#!/usr/bin/env node

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const archiver = require('archiver');

console.log(chalk.blue.bold('\n📦 Packaging Theme...\n'));

async function packageTheme() {
  try {
    // Step 1: Check if build exists
    console.log(chalk.yellow('→ Checking build...'));
    const distDir = path.join(__dirname, '../dist');
    const themeDir = path.join(distDir, 'theme');
    
    if (!await fs.pathExists(themeDir)) {
      console.error(chalk.red('✗ Theme not built. Please run "npm run build" first.'));
      process.exit(1);
    }
    
    // Step 2: Create archive
    console.log(chalk.yellow('→ Creating theme package...'));
    const output = fs.createWriteStream(path.join(distDir, 'theme.zip'));
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });
    
    // Handle archive events
    output.on('close', () => {
      const size = formatBytes(archive.pointer());
      console.log(chalk.green.bold(`\n✅ Theme packaged successfully!`));
      console.log(chalk.cyan(`\n📦 Package Details:`));
      console.log(chalk.gray(`  • File: dist/theme.zip`));
      console.log(chalk.gray(`  • Size: ${size}`));
      console.log(chalk.gray(`  • Files: ${fileCount} files`));
      
      // Check size limits
      if (archive.pointer() > 50 * 1024 * 1024) {
        console.log(chalk.yellow(`\n⚠ Warning: Package size exceeds 50MB`));
        console.log(chalk.yellow(`  Consider optimizing images and removing unnecessary files.`));
      }
      
      console.log(chalk.green.bold(`\n✨ Your theme is ready for upload!\n`));
      displayNextSteps();
    });
    
    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        console.warn(chalk.yellow(`⚠ Warning: ${err.message}`));
      } else {
        throw err;
      }
    });
    
    archive.on('error', (err) => {
      throw err;
    });
    
    // Pipe archive data to the file
    archive.pipe(output);
    
    // Step 3: Add theme files
    console.log(chalk.yellow('→ Adding theme files...'));
    let fileCount = 0;
    
    // Add theme directory
    archive.directory(themeDir, 'theme');
    fileCount += await countFiles(themeDir);
    
    // Add configuration
    const configPath = path.join(distDir, 'theme.config.json');
    if (await fs.pathExists(configPath)) {
      archive.file(configPath, { name: 'theme.config.json' });
      fileCount++;
    }
    
    // Add manifest
    const manifestPath = path.join(distDir, 'manifest.json');
    if (await fs.pathExists(manifestPath)) {
      archive.file(manifestPath, { name: 'manifest.json' });
      fileCount++;
    }
    
    // Add marketplace screenshots + thumbnail. Prefer dist/screenshots
    // (staged by build) so the package is derived from the build; fall back
    // to the root screenshots/ dir for direct packaging.
    const distScreenshots = path.join(distDir, 'screenshots');
    const rootScreenshots = path.join(__dirname, '../screenshots');
    const screenshotsDir = (await fs.pathExists(distScreenshots))
      ? distScreenshots
      : rootScreenshots;
    if (await fs.pathExists(screenshotsDir)) {
      console.log(chalk.yellow('→ Adding screenshots + thumbnail...'));
      archive.directory(screenshotsDir, 'screenshots');
      fileCount += await countFiles(screenshotsDir);
    } else {
      console.log(chalk.yellow('⚠ No screenshots/ — theme will list without preview images'));
    }
    
    // Add README for the packaged theme
    const readmeContent = await generatePackageReadme();
    archive.append(readmeContent, { name: 'README.md' });
    fileCount++;
    
    // Step 4: Finalize archive
    console.log(chalk.yellow('→ Finalizing package...'));
    await archive.finalize();
    
  } catch (error) {
    console.error(chalk.red.bold('\n❌ Packaging failed!\n'));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
}

async function countFiles(dir) {
  let count = 0;
  const items = await fs.readdir(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = await fs.stat(fullPath);
    
    if (stat.isDirectory()) {
      count += await countFiles(fullPath);
    } else {
      count++;
    }
  }
  
  return count;
}

async function generatePackageReadme() {
  const config = await fs.readJson(path.join(__dirname, '../theme.config.json'));
  
  return `# ${config.name}

Version: ${config.version}
Author: ${config.author.name || config.author}

## Description

${config.description}

## Installation

1. Upload this theme package to the theme builder
2. The theme will be extracted and validated
3. Once approved, it will be available for selection

## Features

${Object.entries(config.features || {})
  .filter(([_, enabled]) => enabled)
  .map(([feature]) => `• ${feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}`)
  .join('\n')}

## Support

For support, please contact: ${config.author.email || 'support@example.com'}

## License

This theme is proprietary and for use only with the licensed platform.

---

Generated on ${new Date().toISOString()}
`;
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function displayNextSteps() {
  console.log(chalk.white.bold('Next Steps:'));
  console.log(chalk.gray(`
  1. Upload the theme package (dist/theme.zip) to the theme builder
  2. Fill in the theme information form
  3. Submit for review
  4. Once approved, your theme will be available for use
  
  For testing locally:
  • Run ${chalk.cyan('npm run dev')} to preview your theme
  • Run ${chalk.cyan('npm run validate')} to check for issues
  `));
}

// Run packaging
packageTheme();