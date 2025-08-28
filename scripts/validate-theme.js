#!/usr/bin/env node

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

console.log(chalk.blue.bold('\n🔍 Validating Theme Structure...\n'));

const errors = [];
const warnings = [];

// Required components from src/themes/default
const REQUIRED_COMPONENTS = [
  'auth/login-design.tsx',
  'auth/register-design.tsx',
  'cart/cart-design.tsx',
  'checkout/checkout-design.tsx',
  'home/home-design.tsx',
  'order-confirmation/order-confirmation-design.tsx',
  'pre-order/pre-order-design.tsx',
  'request-order/request-order-design.tsx',
  'store-locator/store-detail-design.tsx',
  'store-locator/store-locator-design.tsx',
  'banners-section.tsx',
  'blog-detail.tsx',
  'blog-list.tsx',
  'blog-widget.tsx',
  'cart-page.tsx',
  'category-list.tsx',
  'category-page.tsx',
  'category-slider.tsx',
  'checkout-page.tsx',
  'content-editor-widget.tsx',
  'featured-products.tsx',
  'filter-products.tsx',
  'footer.tsx',
  'header.tsx',
  'hero-section.tsx',
  'index.ts',
  'order-confirmation-page.tsx',
  'order-summary.tsx',
  'padding-widget.tsx',
  'popular-products.tsx',
  'product-card.tsx',
  'product-description-section.tsx',
  'product-top-section.tsx',
  'search-page.tsx',
  'section-header-filter.tsx',
  'section-header.tsx',
  'single-product-page.tsx',
  'single-product-widget.tsx',
  'single-product.tsx',
  'trending-products.tsx',
  'user-dashboard.tsx',
  'user-layout.tsx',
  'user-profile.tsx',
  'video-section.tsx'
];

async function validateTheme() {
  try {
    // Check theme config
    await validateConfig();
    
    // Check required directories
    await validateDirectories();
    
    // Check required components from default theme
    await validateDefaultComponents();
    
    // Check custom configuration
    await validateCustomConfig();
    
    // Check styles
    await validateStyles();
    
    // Check TypeScript configuration
    await validateTypeScript();
    
    // Check package.json
    await validatePackageJson();
    
    // Display results
    displayResults();
    
  } catch (error) {
    console.error(chalk.red.bold('\n❌ Validation failed!\n'));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
}

async function validateConfig() {
  console.log(chalk.yellow('→ Checking theme configuration...'));
  
  const configPath = path.join(__dirname, '../theme.config.json');
  
  if (!await fs.pathExists(configPath)) {
    errors.push('theme.config.json is missing');
    return;
  }
  
  try {
    const config = await fs.readJson(configPath);
    
    // Required fields
    const requiredFields = ['name', 'slug', 'version', 'author', 'description'];
    for (const field of requiredFields) {
      if (!config[field]) {
        errors.push(`theme.config.json is missing required field: ${field}`);
      }
    }
    
    // Validate slug format
    if (config.slug && !/^[a-z0-9-]+$/.test(config.slug)) {
      errors.push('Theme slug must contain only lowercase letters, numbers, and hyphens');
    }
    
    // Validate version format
    if (config.version && !/^\d+\.\d+\.\d+$/.test(config.version)) {
      warnings.push('Version should follow semantic versioning (x.y.z)');
    }
    
    console.log(chalk.green('  ✓ Theme configuration valid'));
  } catch (error) {
    errors.push(`Invalid theme.config.json: ${error.message}`);
  }
}

async function validateDirectories() {
  console.log(chalk.yellow('→ Checking directory structure...'));
  
  const requiredDirs = [
    'src/themes/custom',
    'src/themes/custom/auth',
    'src/themes/custom/cart',
    'src/themes/custom/checkout',
    'src/themes/custom/home',
    'src/themes/custom/order-confirmation',
    'src/themes/custom/pre-order',
    'src/themes/custom/request-order',
    'src/themes/custom/store-locator',
    'preview',
    'scripts'
  ];
  
  for (const dir of requiredDirs) {
    const dirPath = path.join(__dirname, '..', dir);
    if (!await fs.pathExists(dirPath)) {
      errors.push(`Required directory missing: ${dir}`);
    }
  }
  
  if (errors.length === 0) {
    console.log(chalk.green('  ✓ Directory structure valid'));
  }
}

async function validateDefaultComponents() {
  console.log(chalk.yellow('→ Checking components from default theme...'));
  
  const customThemeDir = path.join(__dirname, '../src/themes/custom');
  
  if (!await fs.pathExists(customThemeDir)) {
    errors.push('Custom theme directory missing - you must copy components from src/themes/default first');
    return;
  }
  
  let missingComponents = 0;
  let foundComponents = 0;
  
  for (const component of REQUIRED_COMPONENTS) {
    const componentPath = path.join(customThemeDir, component);
    if (!await fs.pathExists(componentPath)) {
      warnings.push(`Component missing: ${component} - copy from src/themes/default`);
      missingComponents++;
    } else {
      foundComponents++;
    }
  }
  
  if (missingComponents === REQUIRED_COMPONENTS.length) {
    errors.push('No components found - you MUST copy all components from src/themes/default first!');
    errors.push('Run: cp -r ../store-fronted/src/themes/default/* ./src/themes/custom/');
  } else if (missingComponents > 0) {
    warnings.push(`${missingComponents} components missing from default theme`);
    console.log(chalk.yellow(`  ⚠ Found ${foundComponents}/${REQUIRED_COMPONENTS.length} required components`));
  } else {
    console.log(chalk.green(`  ✓ All ${REQUIRED_COMPONENTS.length} components found`));
  }
}

async function validateCustomConfig() {
  console.log(chalk.yellow('→ Checking custom configuration...'));
  
  const configDirs = ['config', 'styles', 'assets'];
  const customThemeDir = path.join(__dirname, '../src/themes/custom');
  
  for (const dir of configDirs) {
    const dirPath = path.join(customThemeDir, dir);
    if (!await fs.pathExists(dirPath)) {
      warnings.push(`Custom ${dir} directory missing`);
    }
  }
  
  // Check for main index.ts file
  const indexPath = path.join(customThemeDir, 'index.ts');
  if (await fs.pathExists(indexPath)) {
    try {
      const indexContent = await fs.readFile(indexPath, 'utf8');
      if (!indexContent.includes('export') || indexContent.length < 100) {
        warnings.push('index.ts appears to be empty or invalid');
      }
    } catch (error) {
      warnings.push(`Could not read index.ts: ${error.message}`);
    }
  }
  
  console.log(chalk.green('  ✓ Custom configuration checked'));
}

async function validateStyles() {
  console.log(chalk.yellow('→ Checking styles...'));
  
  const stylesDir = path.join(__dirname, '../src/themes/custom/styles');
  
  if (!await fs.pathExists(stylesDir)) {
    warnings.push('Styles directory missing - consider creating custom styles');
    return;
  }
  
  // Check for common style files
  const styleFiles = ['variables.scss', 'globals.scss', 'mixins.scss'];
  for (const file of styleFiles) {
    const filePath = path.join(stylesDir, file);
    if (!await fs.pathExists(filePath)) {
      warnings.push(`Style file missing: ${file} - consider adding for customization`);
    }
  }
  
  console.log(chalk.green('  ✓ Styles structure checked'));
}

async function validateTypeScript() {
  console.log(chalk.yellow('→ Checking TypeScript configuration...'));
  
  const tsconfigPath = path.join(__dirname, '../tsconfig.json');
  
  if (!await fs.pathExists(tsconfigPath)) {
    warnings.push('tsconfig.json missing');
    return;
  }
  
  try {
    const tsconfig = await fs.readJson(tsconfigPath);
    
    if (!tsconfig.compilerOptions) {
      warnings.push('tsconfig.json missing compilerOptions');
    }
    
    // Check for theme path aliases
    if (!tsconfig.compilerOptions.paths || !tsconfig.compilerOptions.paths['@theme/*']) {
      warnings.push('TypeScript path aliases for @theme not configured');
    }
    
    console.log(chalk.green('  ✓ TypeScript configuration valid'));
  } catch (error) {
    warnings.push(`Invalid tsconfig.json: ${error.message}`);
  }
}

async function validatePackageJson() {
  console.log(chalk.yellow('→ Checking package.json...'));
  
  const packagePath = path.join(__dirname, '../package.json');
  
  if (!await fs.pathExists(packagePath)) {
    errors.push('package.json missing');
    return;
  }
  
  try {
    const packageJson = await fs.readJson(packagePath);
    
    // Check required scripts
    const requiredScripts = ['dev', 'build', 'validate', 'package'];
    for (const script of requiredScripts) {
      if (!packageJson.scripts || !packageJson.scripts[script]) {
        warnings.push(`Missing script: ${script}`);
      }
    }
    
    // Check dependencies
    if (!packageJson.dependencies || Object.keys(packageJson.dependencies).length === 0) {
      warnings.push('No dependencies defined');
    }
    
    console.log(chalk.green('  ✓ package.json valid'));
  } catch (error) {
    errors.push(`Invalid package.json: ${error.message}`);
  }
}

function displayResults() {
  console.log('\n' + chalk.bold('Validation Results:'));
  console.log('─'.repeat(50));
  
  if (errors.length > 0) {
    console.log(chalk.red.bold(`\n❌ Errors (${errors.length}):`));
    errors.forEach(error => {
      console.log(chalk.red(`  • ${error}`));
    });
  }
  
  if (warnings.length > 0) {
    console.log(chalk.yellow.bold(`\n⚠ Warnings (${warnings.length}):`));
    warnings.forEach(warning => {
      console.log(chalk.yellow(`  • ${warning}`));
    });
  }
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log(chalk.green.bold('\n✅ Theme validation passed with no issues!'));
    console.log(chalk.green('All components from default theme are present and configured correctly.'));
  } else if (errors.length === 0) {
    console.log(chalk.green.bold('\n✅ Theme validation passed with warnings.'));
    if (warnings.some(w => w.includes('missing from default theme'))) {
      console.log(chalk.yellow('\nTo fix missing component warnings, run:'));
      console.log(chalk.cyan('cp -r ../store-fronted/src/themes/default/* ./src/themes/custom/'));
    }
  } else {
    console.log(chalk.red.bold('\n❌ Theme validation failed. Please fix errors before packaging.'));
    if (errors.some(e => e.includes('copy components from src/themes/default'))) {
      console.log(chalk.red('\n🚨 CRITICAL: You must copy components from the default theme first!'));
      console.log(chalk.yellow('Run this command to copy components:'));
      console.log(chalk.cyan('cp -r ../store-fronted/src/themes/default/* ./src/themes/custom/'));
    }
    process.exit(1);
  }
  
  console.log('\n');
}

// Run validation
validateTheme();