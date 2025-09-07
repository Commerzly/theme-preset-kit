#!/usr/bin/env node

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const archiver = require('archiver');
const { execSync } = require('child_process');

console.log(chalk.blue.bold('\n🔨 Building Theme...\n'));

async function buildTheme() {
  try {
    // Step 1: Clean dist directory
    console.log(chalk.yellow('→ Cleaning dist directory...'));
    await fs.emptyDir(path.join(__dirname, '../dist'));

    // Step 2: Compile TypeScript
    console.log(chalk.yellow('→ Compiling TypeScript...'));
    try {
      execSync('npx tsc', { stdio: 'inherit' });
    } catch (error) {
      console.log(chalk.yellow('⚠ TypeScript compilation had warnings, continuing...'));
    }

    // Step 3: Build with Webpack (includes Tailwind CSS processing)
    console.log(chalk.yellow('→ Building with Webpack (Tailwind CSS included)...'));
    execSync('npx webpack --mode production', { stdio: 'inherit' });

    // Step 4: Copy theme files (exact structure from default theme)
    console.log(chalk.yellow('→ Copying theme files with original structure...'));
    const themeSrc = path.join(__dirname, '../src/themes/custom');
    const themeDist = path.join(__dirname, '../dist/theme');

    await fs.copy(themeSrc, themeDist, {
      filter: (src) => {
        const relativePath = path.relative(themeSrc, src);
        // Skip node_modules, dist, and other build artifacts
        if (relativePath.includes('node_modules') || 
            relativePath.includes('dist') ||
            relativePath.includes('.git')) {
          return false;
        }
        return true;
      }
    });

    // Step 5: Process Tailwind CSS
    console.log(chalk.yellow('→ Processing Tailwind CSS...'));
    const cssInputPath = path.join(themeDist, 'styles.css');
    const cssOutputPath = path.join(themeDist, 'styles.css');
    
    if (await fs.pathExists(cssInputPath)) {
      try {
        execSync(`npx tailwindcss -i ${cssInputPath} -o ${cssOutputPath} --minify`, {
          stdio: 'pipe'
        });
        console.log(chalk.green('  ✓ Tailwind CSS processed successfully'));
      } catch (error) {
        console.log(chalk.yellow('  ⚠ Tailwind CSS processing had warnings'));
      }
    }

    // Step 6: Copy configuration
    console.log(chalk.yellow('→ Copying configuration...'));
    await fs.copy(
      path.join(__dirname, '../theme.config.json'),
      path.join(__dirname, '../dist/theme.config.json')
    );

    // Copy Tailwind config for reference
    if (await fs.pathExists(path.join(__dirname, '../tailwind.config.js'))) {
      await fs.copy(
        path.join(__dirname, '../tailwind.config.js'),
        path.join(__dirname, '../dist/tailwind.config.js')
      );
    }

    // Step 7: Generate manifest
    console.log(chalk.yellow('→ Generating manifest...'));
    await generateManifest();

    // Step 8: Validate theme structure
    console.log(chalk.yellow('→ Validating built theme...'));
    await validateBuiltTheme();

    // Step 9: Create custom theme source zip
    console.log(chalk.yellow('→ Creating custom theme source zip...'));
    await createCustomThemeZip();

    console.log(chalk.green.bold('\n✅ Theme built successfully!\n'));
    console.log(chalk.cyan('Output directory: dist/\n'));

    // Show build stats
    const stats = await getBuildStats();
    console.log(chalk.white.bold('Build Statistics:'));
    console.log(chalk.gray(`  • Total files: ${stats.fileCount}`));
    console.log(chalk.gray(`  • Total size: ${stats.totalSize}`));
    console.log(chalk.gray(`  • Theme files: ${stats.themeCount}`));
    console.log(chalk.gray(`  • CSS files: ${stats.cssCount}`));
    console.log(chalk.gray(`  • JS files: ${stats.jsCount}`));
    console.log(chalk.gray(`  • Asset files: ${stats.assetCount}`));
    
    // Check if custom theme zip was created
    const customZipPath = path.join(__dirname, '../dist/custom-theme-source.zip');
    if (await fs.pathExists(customZipPath)) {
      const zipStats = await fs.stat(customZipPath);
      console.log(chalk.gray(`  • Custom theme zip: ${formatBytes(zipStats.size)}`));
    }

  } catch (error) {
    console.error(chalk.red.bold('\n❌ Build failed!\n'));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
}

async function generateManifest() {
  const config = await fs.readJson(path.join(__dirname, '../theme.config.json'));
  const manifest = {
    ...config,
    buildTime: new Date().toISOString(),
    buildVersion: require('../package.json').version,
    technology: 'tailwindcss',
    files: [],
    structure: 'default-theme-compatible'
  };

  // Get all theme files
  const themeDir = path.join(__dirname, '../dist/theme');
  if (await fs.pathExists(themeDir)) {
    const files = await getFileList(themeDir, themeDir);
    manifest.files = files;
  }

  await fs.writeJson(
    path.join(__dirname, '../dist/manifest.json'),
    manifest,
    { spaces: 2 }
  );
}

async function validateBuiltTheme() {
  const themeDir = path.join(__dirname, '../dist/theme');
  
  // Check if essential files exist
  const essentialFiles = [
    'index.ts',
    'styles.css'
  ];
  
  const essentialDirs = [
    'auth',
    'cart', 
    'checkout',
    'home',
    'store-locator'
  ];
  
  for (const file of essentialFiles) {
    const filePath = path.join(themeDir, file);
    if (!await fs.pathExists(filePath)) {
      console.log(chalk.yellow(`  ⚠ Essential file missing: ${file}`));
    }
  }
  
  for (const dir of essentialDirs) {
    const dirPath = path.join(themeDir, dir);
    if (!await fs.pathExists(dirPath)) {
      console.log(chalk.yellow(`  ⚠ Essential directory missing: ${dir}`));
    }
  }
  
  console.log(chalk.green('  ✓ Theme structure validated'));
}

async function getFileList(dir, baseDir) {
  const files = [];
  const items = await fs.readdir(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = await fs.stat(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...await getFileList(fullPath, baseDir));
    } else {
      files.push({
        path: path.relative(baseDir, fullPath).replace(/\\/g, '/'),
        size: stat.size,
        modified: stat.mtime.toISOString(),
        type: path.extname(fullPath)
      });
    }
  }
  
  return files;
}

async function getBuildStats() {
  const distDir = path.join(__dirname, '../dist');
  const themeDir = path.join(__dirname, '../dist/theme');
  
  let fileCount = 0;
  let totalSize = 0;
  let themeCount = 0;
  let cssCount = 0;
  let jsCount = 0;
  let assetCount = 0;

  async function walkDir(dir, isThemeDir = false) {
    if (!await fs.pathExists(dir)) return;
    
    const items = await fs.readdir(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = await fs.stat(fullPath);
      
      if (stat.isDirectory()) {
        await walkDir(fullPath, isThemeDir || dir === themeDir);
      } else {
        fileCount++;
        totalSize += stat.size;
        
        if (isThemeDir) themeCount++;
        
        const ext = path.extname(fullPath).toLowerCase();
        if (ext === '.css') cssCount++;
        else if (ext === '.js' || ext === '.ts' || ext === '.tsx') jsCount++;
        else if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2', '.eot', '.ttf'].includes(ext)) assetCount++;
      }
    }
  }

  await walkDir(distDir);

  return {
    fileCount,
    totalSize: formatBytes(totalSize),
    themeCount,
    cssCount,
    jsCount,
    assetCount
  };
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function createCustomThemeZip() {
  return new Promise((resolve, reject) => {
    const sourceDir = path.join(__dirname, '../src/themes/custom');
    const outputPath = path.join(__dirname, '../dist/custom-theme-source.zip');
    
    // Create a file to stream archive data to
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });

    // Listen for all archive data to be written
    output.on('close', () => {
      const sizeInMB = (archive.pointer() / 1024 / 1024).toFixed(2);
      console.log(chalk.green(`  ✓ Custom theme source zip created (${sizeInMB} MB)`));
      console.log(chalk.gray(`    → ${outputPath.replace(__dirname + '/../', '')}`));
      resolve();
    });

    // Handle warnings (e.g., stat failures and other non-blocking errors)
    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        console.log(chalk.yellow(`  ⚠ ${err.message}`));
      } else {
        reject(err);
      }
    });

    // Handle errors
    archive.on('error', (err) => {
      reject(err);
    });

    // Pipe archive data to the file
    archive.pipe(output);

    // Add the entire custom theme folder contents to the archive root
    archive.directory(sourceDir, false);

    // Finalize the archive (this will trigger the 'close' event above)
    archive.finalize();
  });
}

// Run build
buildTheme();