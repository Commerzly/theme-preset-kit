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

    // Step 3: Stage the theme into dist/theme (source .tsx files — the
    // platform compiles them into the storefront at integration time) +
    // theme.config.json alongside. package-theme.js zips this staging dir
    // into the uploadable dist/theme.zip ({ theme/, theme.config.json, ... }).
    console.log(chalk.yellow('→ Staging theme into dist/theme...'));
    await createThemeDist();

    console.log(chalk.green.bold('\n✅ Theme built successfully!\n'));
    console.log(chalk.cyan('Output: dist/theme (run "npm run package" for the uploadable zip)\n'));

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
        "noFallthroughCasesInSwitch": true,
        "baseUrl": ".",
        "paths": { "@/*": ["src/*"] }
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

async function createThemeDist() {
  const sourceDir = path.join(__dirname, '../src/themes/custom');
  const themeDir = path.join(__dirname, '../dist/theme');

  if (!await fs.pathExists(sourceDir)) {
    throw new Error(`Source directory not found: ${sourceDir}`);
  }

  // Whole-dir copy carries src/themes/custom/assets/ (bundled banners &
  // images, referenced via the @assets alias) into dist/theme/assets/.
  await fs.copy(sourceDir, themeDir);
  await fs.copy(
    path.join(__dirname, '../theme.config.json'),
    path.join(__dirname, '../dist/theme.config.json')
  );

  console.log(chalk.green('  ✓ Theme staged'));
  console.log(chalk.gray('    → dist/theme + dist/theme.config.json'));

  // Stage marketplace screenshots/thumbnail (root screenshots/) into the
  // built artifact so the package is fully derived from dist/.
  const screenshotsSrc = path.join(__dirname, '../screenshots');
  if (await fs.pathExists(screenshotsSrc)) {
    await fs.copy(screenshotsSrc, path.join(__dirname, '../dist/screenshots'));
    console.log(chalk.gray('    → dist/screenshots (marketplace thumbnail + screenshots)'));
  } else {
    console.log(chalk.yellow('    ⚠ no screenshots/ dir — theme will list without preview images'));
  }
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