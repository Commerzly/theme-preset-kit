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

    // Step 2: Check TypeScript compilation for src/themes/custom folder only
    console.log(chalk.yellow('→ Checking TypeScript compilation for custom theme...'));
    await checkTypeScriptErrors();

    // Step 3: Create theme zip from src/themes/custom folder
    console.log(chalk.yellow('→ Creating theme zip from src/themes/custom folder...'));
    await createThemeZip();

    console.log(chalk.green.bold('\n✅ Theme built successfully!\n'));
    console.log(chalk.cyan('Output: dist/theme.zip\n'));

    // Show build stats
    const stats = await getBuildStats();
    console.log(chalk.white.bold('Build Statistics:'));
    console.log(chalk.gray(`  • Theme zip: ${stats.zipSize}`));
    console.log(chalk.gray(`  • Source files included: ${stats.fileCount}`));

  } catch (error) {
    console.error(chalk.red.bold('\n❌ Build failed!\n'));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
}

async function checkTypeScriptErrors() {
  try {
    // Create a temporary tsconfig just for the custom theme folder
    const tempTsConfig = {
      "compilerOptions": {
        "target": "es2020",
        "module": "esnext",
        "lib": ["dom", "dom.iterable", "es6"],
        "allowJs": true,
        "skipLibCheck": true,
        "esModuleInterop": true,
        "allowSyntheticDefaultImports": true,
        "strict": true,
        "forceConsistentCasingInFileNames": true,
        "moduleResolution": "node",
        "resolveJsonModule": true,
        "isolatedModules": true,
        "noEmit": true,
        "jsx": "react-jsx",
        "noUnusedLocals": false,
        "noUnusedParameters": false,
        "exactOptionalPropertyTypes": false,
        "noImplicitReturns": true,
        "noFallthroughCasesInSwitch": true
      },
      "include": [
        "src/themes/custom/**/*",
        "src/types/**/*",
        "src/lib/**/*",
        "src/components/**/*",
        "src/contexts/**/*",
        "src/hooks/**/*"
      ],
      "exclude": [
        "node_modules",
        "dist",
        "preview"
      ]
    };
    
    const tempTsConfigPath = path.join(__dirname, '../tsconfig.build-check.json');
    await fs.writeJson(tempTsConfigPath, tempTsConfig, { spaces: 2 });
    
    try {
      // Run TypeScript compiler with noEmit to only check for errors
      execSync(`npx tsc --project ${tempTsConfigPath} --noEmit`, { 
        stdio: 'pipe',
        encoding: 'utf8'
      });
      console.log(chalk.green('  ✓ No TypeScript errors found in custom theme'));
    } catch (error) {
      const output = error.stdout || error.stderr || error.message;
      console.log(chalk.yellow('\n  ⚠ TypeScript compilation warnings found:\n'));
      console.log(chalk.gray(output));
      console.log(chalk.yellow('  → Build continuing with warnings (fix these when possible)'));
    }
    
    // Clean up temp config file
    await fs.remove(tempTsConfigPath);
    
  } catch (error) {
    console.log(chalk.yellow('  ⚠ TypeScript check skipped (tsc not available or other issue)'));
    console.log(chalk.gray(`    ${error.message}`));
  }
}

async function createThemeZip() {
  return new Promise((resolve, reject) => {
    const sourceDir = path.join(__dirname, '../src/themes/custom');
    const outputPath = path.join(__dirname, '../dist/theme.zip');
    
    // Check if source directory exists
    if (!fs.pathExistsSync(sourceDir)) {
      reject(new Error(`Source directory not found: ${sourceDir}`));
      return;
    }
    
    // Create a file to stream archive data to
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });

    // Listen for all archive data to be written
    output.on('close', () => {
      const sizeInMB = (archive.pointer() / 1024 / 1024).toFixed(2);
      console.log(chalk.green(`  ✓ Theme zip created (${sizeInMB} MB)`));
      console.log(chalk.gray(`    → dist/theme.zip`));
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

async function getBuildStats() {
  const zipPath = path.join(__dirname, '../dist/theme.zip');
  const sourceDir = path.join(__dirname, '../src/themes/custom');
  
  let fileCount = 0;
  let zipSize = '0 MB';

  // Count files in source directory
  if (await fs.pathExists(sourceDir)) {
    async function countFiles(dir) {
      const items = await fs.readdir(dir);
      
      for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = await fs.stat(fullPath);
        
        if (stat.isDirectory()) {
          await countFiles(fullPath);
        } else {
          fileCount++;
        }
      }
    }
    
    await countFiles(sourceDir);
  }

  // Get zip file size
  if (await fs.pathExists(zipPath)) {
    const zipStats = await fs.stat(zipPath);
    zipSize = formatBytes(zipStats.size);
  }

  return {
    fileCount,
    zipSize
  };
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Run build
buildTheme();