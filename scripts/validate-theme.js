#!/usr/bin/env node

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

console.log(chalk.blue.bold('\n🔍 Validating Theme Structure...\n'));

const errors = [];
const warnings = [];

/**
 * Reject a leading UTF-8 BOM on a JSON file.
 *
 * This script reads JSON through fs-extra -> jsonfile, which calls stripBom(),
 * so a BOM parses fine here. The submission validator does
 * `JSON.parse(entry.getData().toString("utf8"))` on the raw zip entry, which
 * throws. Without this check a BOM'd file passes every local gate and is then
 * rejected on upload as "not valid JSON" — with nothing locally to reproduce.
 * Editors that write "UTF-8 with BOM" (common on Windows) are the usual source.
 */
async function checkBom(filePath, label, sink = errors) {
  try {
    const buf = await fs.readFile(filePath);
    if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
      sink.push(
        `${label} starts with a UTF-8 BOM. It will be rejected on submission as ` +
        `"not valid JSON". Re-save the file as UTF-8 without BOM, or run: ` +
        `sed -i '1s/^\\xEF\\xBB\\xBF//' "${filePath}"`
      );
    }
  } catch {
    /* unreadable files are reported by the caller's own parse */
  }
}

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

    // Check default-page templates + header/footer presets against the
    // canonical widget/section contract
    await validateTemplates();

    // Check custom widget defs (widgets/x-<slug>-<name>/widget.json)
    await validateCustomWidgets();

    // Check theme-shipped landing page templates (landing-templates/*.json)
    await validateLandingTemplates();

    // Check the optional demo catalog (demo-data/) seeded into the demo store
    await validateDemoCatalog();

    // Check the checkout wires the address form (a guest cannot order without it)
    await validateCheckoutWiring();
  await validateCartShippingClaim();
  await validateNavigationTargets();

    // Check marketplace screenshots/thumbnail + bundled static assets
    await validateAssets();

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
    // BOM check BEFORE parsing. fs.readJson (fs-extra -> jsonfile) calls
    // stripBom(), so a UTF-8 BOM is invisible here — but the submission
    // validator uses JSON.parse on the raw zip entry, which throws. That
    // mismatch let a BOM'd package pass every local gate and then be rejected
    // on upload as "not valid JSON", with nothing local to reproduce it.
    // Flag it here so the developer sees it before they submit.
    await checkBom(configPath, 'theme.config.json', errors);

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

async function validateTemplates() {
  console.log(chalk.yellow('→ Checking default-page templates...'));

  const schemaPath = path.join(__dirname, '../schemas/canonical-widgets.json');
  if (!await fs.pathExists(schemaPath)) {
    warnings.push('schemas/canonical-widgets.json missing - template names not validated');
    return;
  }
  const canonical = await fs.readJson(schemaPath);
  const known = new Set([...(canonical.widgets || []), ...(canonical.sections || [])]);
  const systemTypes = new Set(canonical.systemPageTypes || []);

  let themeSlug = '';
  try {
    themeSlug = (await fs.readJson(path.join(__dirname, '../theme.config.json'))).slug || '';
  } catch { /* config errors reported earlier */ }
  // Custom theme widgets must be namespaced x-<slug>-<name>
  const customWidgetRe = themeSlug
    ? new RegExp(`^x-${themeSlug}-[a-z0-9][a-z0-9-]*$`)
    : null;

  const isKnown = (name) =>
    known.has(name) || (customWidgetRe && customWidgetRe.test(name));

  // Deep walk: widgets[] + nested row cells (data.cells: Widget[][])
  const collectUnknown = (widgets, acc) => {
    for (const w of widgets || []) {
      if (w && typeof w.name === 'string' && w.name && !isKnown(w.name)) {
        acc.add(w.name);
      }
      if (w && w.data && Array.isArray(w.data.cells)) {
        for (const cell of w.data.cells) collectUnknown(cell, acc);
      }
    }
    return acc;
  };

  const templatesDir = path.join(__dirname, '../src/themes/custom/templates');
  if (!await fs.pathExists(templatesDir)) {
    warnings.push('templates/ directory missing - theme ships no default-page layouts');
    return;
  }

  let checked = 0;
  for (const file of await fs.readdir(templatesDir)) {
    if (!file.endsWith('.json')) continue;
    const type = file.replace(/\.json$/, '');
    let tpl;
    await checkBom(path.join(templatesDir, file), `templates/${file}`);
    try {
      tpl = await fs.readJson(path.join(templatesDir, file));
    } catch (e) {
      errors.push(`templates/${file} is not valid JSON: ${e.message}`);
      continue;
    }
    if (!systemTypes.has(type)) {
      errors.push(`templates/${file}: "${type}" is not a system page type`);
      continue;
    }
    if (tpl.type && tpl.type !== type) {
      errors.push(`templates/${file}: "type" field (${tpl.type}) must match the filename`);
    }
    if (!Array.isArray(tpl.widgets)) {
      errors.push(`templates/${file}: "widgets" must be an array`);
      continue;
    }
    const unknown = collectUnknown(tpl.widgets, new Set());
    for (const name of unknown) {
      errors.push(
        `templates/${file}: unknown section/widget "${name}" ` +
        `(not in canonical contract${themeSlug ? ` and not x-${themeSlug}-*` : ''})`
      );
    }
    checked++;
  }

  // header/footer presets: JSON-parse check only (shape owned by the
  // header/footer builder)
  const hfDir = path.join(__dirname, '../src/themes/custom/header-footer');
  if (await fs.pathExists(hfDir)) {
    for (const file of await fs.readdir(hfDir)) {
      if (!file.endsWith('.json')) continue;
      try {
        await fs.readJson(path.join(hfDir, file));
      } catch (e) {
        errors.push(`header-footer/${file} is not valid JSON: ${e.message}`);
      }
    }
  }

  console.log(chalk.green(`  ✓ ${checked} default-page template(s) checked`));
}

/**
 * landing-templates/<name>.json — ready-made landing pages the theme ships.
 * Served to the merchant dashboard's "New landing page" picker while the
 * theme is active (backend table theme_landing_templates, synced at
 * materialize-seed time). Shape: { name, description?, widgets[], pageSettings? }
 * in the app-11 "widgets-v1" format. Optional — most themes ship 1-3.
 */
async function validateLandingTemplates() {
  console.log(chalk.yellow('→ Checking landing page templates...'));

  const dir = path.join(__dirname, '../src/themes/custom/landing-templates');
  if (!await fs.pathExists(dir)) {
    console.log(chalk.green('  ✓ No landing templates (landing-templates/ absent) — OK'));
    return;
  }

  const schemaPath = path.join(__dirname, '../schemas/canonical-widgets.json');
  const canonical = (await fs.pathExists(schemaPath))
    ? await fs.readJson(schemaPath)
    : { widgets: [], sections: [] };
  const known = new Set([...(canonical.widgets || []), ...(canonical.sections || [])]);

  let themeSlug = '';
  try {
    themeSlug = (await fs.readJson(path.join(__dirname, '../theme.config.json'))).slug || '';
  } catch { /* reported earlier */ }
  const customWidgetRe = themeSlug
    ? new RegExp(`^x-${themeSlug}-[a-z0-9][a-z0-9-]*$`)
    : null;
  const isKnown = (name) =>
    known.has(name) || (customWidgetRe && customWidgetRe.test(name));

  const collectUnknown = (widgets, acc) => {
    for (const w of widgets || []) {
      if (w && typeof w.name === 'string' && w.name && !isKnown(w.name)) {
        acc.add(w.name);
      }
      if (w && w.data && Array.isArray(w.data.cells)) {
        for (const cell of w.data.cells) collectUnknown(cell, acc);
      }
    }
    return acc;
  };

  let checked = 0;
  for (const file of await fs.readdir(dir)) {
    if (!file.endsWith('.json')) continue;
    let tpl;
    try {
      tpl = await fs.readJson(path.join(dir, file));
    } catch (e) {
      errors.push(`landing-templates/${file} is not valid JSON: ${e.message}`);
      continue;
    }
    // Backend syncLandingTemplates enforces the same two requirements.
    if (!tpl.name || typeof tpl.name !== 'string') {
      errors.push(`landing-templates/${file}: "name" (display name) is required`);
    }
    if (!Array.isArray(tpl.widgets)) {
      errors.push(`landing-templates/${file}: "widgets" must be an array`);
      continue;
    }
    if (!tpl.widgets.length) {
      warnings.push(`landing-templates/${file}: widgets[] is empty — template seeds a blank page`);
    }
    const unknown = collectUnknown(tpl.widgets, new Set());
    for (const name of unknown) {
      errors.push(
        `landing-templates/${file}: unknown widget "${name}" ` +
        `(not in canonical contract${themeSlug ? ` and not x-${themeSlug}-*` : ''})`
      );
    }
    checked++;
  }

  console.log(chalk.green(`  ✓ ${checked} landing template(s) checked`));
}

async function validateCustomWidgets() {
  console.log(chalk.yellow('→ Checking custom theme widgets...'));

  const widgetsDir = path.join(__dirname, '../src/themes/custom/widgets');
  if (!await fs.pathExists(widgetsDir)) {
    console.log(chalk.green('  ✓ No custom widgets (widgets/ absent) — OK'));
    return;
  }

  let themeSlug = '';
  try {
    themeSlug = (await fs.readJson(path.join(__dirname, '../theme.config.json'))).slug || '';
  } catch { /* reported earlier */ }
  const nameRe = themeSlug
    ? new RegExp(`^x-${themeSlug}-[a-z0-9][a-z0-9-]*$`)
    : /^x-[a-z0-9-]+-[a-z0-9][a-z0-9-]*$/;
  // Aligned with the dashboard's FieldType union (app 11 widget-registry.ts).
  // Legacy aliases (toggle/image) kept for back-compat with older themes.
  const FIELD_TYPES = new Set([
    'text', 'textarea', 'number', 'range', 'color', 'switch', 'select', 'richtext',
    'code', 'media', 'image-list', 'bg-image', 'link', 'product-picker',
    'category-picker', 'brand-picker', 'logical-builder', 'repeater', 'tabs',
    // legacy aliases
    'toggle', 'image',
  ]);

  const entries = (await fs.readdir(widgetsDir, { withFileTypes: true }))
    .filter((e) => e.isDirectory())
    .map((e) => e.name);

  let checked = 0;
  for (const dir of entries) {
    if (!nameRe.test(dir)) {
      errors.push(`widgets/${dir}: folder must be namespaced x-${themeSlug || '<slug>'}-<name>`);
      continue;
    }
    const defPath = path.join(widgetsDir, dir, 'widget.json');
    const hasComponent =
      (await fs.pathExists(path.join(widgetsDir, dir, 'index.tsx'))) ||
      (await fs.pathExists(path.join(widgetsDir, dir, 'index.ts')));
    if (!hasComponent) {
      errors.push(`widgets/${dir}: missing index.tsx component`);
    }
    if (!await fs.pathExists(defPath)) {
      errors.push(`widgets/${dir}: missing widget.json definition`);
      continue;
    }
    let def;
    try {
      def = await fs.readJson(defPath);
    } catch (e) {
      errors.push(`widgets/${dir}/widget.json is not valid JSON: ${e.message}`);
      continue;
    }
    if (def.name !== dir) {
      errors.push(`widgets/${dir}/widget.json: "name" (${def.name}) must equal the folder name`);
    }
    if (!def.label) errors.push(`widgets/${dir}/widget.json: "label" is required`);
    if (!Array.isArray(def.fields)) {
      errors.push(`widgets/${dir}/widget.json: "fields" must be an array`);
    } else {
      def.fields.forEach((f, i) => {
        if (!f || !f.path || !f.label || !f.type) {
          errors.push(`widgets/${dir}/widget.json: fields[${i}] needs path, label, type`);
        } else if (!FIELD_TYPES.has(f.type)) {
          errors.push(
            `widgets/${dir}/widget.json: fields[${i}].type "${f.type}" is not a supported control ` +
            `(${[...FIELD_TYPES].join(', ')})`
          );
        }
      });
    }
    checked++;
  }

  // widgets/index.ts must exist and reference every widget dir
  if (entries.length > 0) {
    const indexPath = path.join(widgetsDir, 'index.ts');
    if (!await fs.pathExists(indexPath)) {
      errors.push('widgets/index.ts missing — must export every custom widget');
    } else {
      const src = await fs.readFile(indexPath, 'utf8');
      for (const dir of entries) {
        if (!src.includes(`"./${dir}"`) && !src.includes(`'./${dir}'`)) {
          errors.push(`widgets/index.ts does not export "${dir}"`);
        }
      }
    }
  }

  console.log(chalk.green(`  ✓ ${checked} custom widget(s) checked`));
}

/**
 * The optional demo catalog seeded into this theme's demo store.
 *
 * Entirely optional — without it the demo store falls back to the platform's
 * generic catalog. But when it IS present these rules must hold, because every
 * one of them otherwise surfaces as a half-seeded store: a duplicate `ref`
 * silently merging two products, a categoryRef naming a category that was never
 * declared, an image the package does not actually contain.
 *
 * Mirrors the server-side check in app-07's ThemePackageValidatorService, so a
 * theme fails here — where the author can fix it in seconds — rather than at
 * submission.
 */
const DEMO_MAX_PRODUCTS = 40;
// Hosts next/image will actually load (app-03 next.config remotePatterns).
// Anything else renders blank, so demo-data must not point at it.
const ALLOWED_IMAGE_HOSTS = [
  'static.bitcommerz.com',
  'media-data.s3.ap-south-1.amazonaws.com',
  'bbt-ecom01.s3.ap-southeast-1.amazonaws.com',
];

const DEMO_IMAGE_MAX_BYTES = 300 * 1024;
const DEMO_DATA_MAX_BYTES = 15 * 1024 * 1024;

/**
 * The checkout must pass `onChange` to AddAddressForm.
 *
 * AddAddressForm has no submit button — it publishes the live form data
 * through `onChange`, and that is what fills the checkout's shipping data as
 * the shopper types. A theme that wires only `onSubmit` looks completely
 * normal and is completely broken: the guest fills the form, nothing reads it,
 * and Place Order stays disabled forever with no error. Six shipped themes had
 * this before it was caught in production, which is why it is an error here
 * rather than a warning.
 */
async function validateCheckoutWiring() {
  console.log(chalk.yellow('→ Checking checkout wiring...'));

  const dir = path.join(__dirname, '../src/themes/custom');
  const candidates = [
    path.join(dir, 'checkout/checkout-design.tsx'),
    path.join(dir, 'checkout-page.tsx'),
  ];

  const file = candidates.find((f) => fs.existsSync(f));
  if (!file) return; // theme does not override checkout at all

  const src = await fs.readFile(file, 'utf8');
  if (!src.includes('AddAddressForm')) return; // not using the shared form

  // Scope the test to the AddAddressForm element itself. Testing the whole
  // file is useless: checkouts are full of other onChange handlers (coupon
  // input, custom fields), so a missing wiring still "passes".
  const open = src.indexOf('<AddAddressForm');
  const tag = src.slice(open, open + 2000);
  const end = tag.search(/\/>|>\s*\n/);
  const props = end > 0 ? tag.slice(0, end) : tag;

  // The delivery picker lives in the same file and is just as load-bearing: the
  // container reads the shopper's choice off `selectedAddress.deliveryType` and
  // refuses the order without it, so a checkout that never renders the shop's
  // `deliveryBaseCharges` cannot take an order on any shop that configures
  // delivery charges. One did, on a live store.
  // Match the ITERATION, not a mention: a theme that destructures the prop, or
  // names it in a comment, and never draws the options is exactly the broken
  // case this catches.
  if (!/deliveryBaseCharges[\s\S]{0,80}?\.map\s*\(/.test(src)) {
    errors.push(
      `${path.relative(path.join(__dirname, '..'), file)} never renders ` +
        'deliveryBaseCharges — the delivery picker is the THEME\'s to draw. ' +
        'Without it a shopper on any shop with delivery charges has nothing to ' +
        'select, and the container refuses the order because no delivery type ' +
        'was ever set. Copy the "Delivery options" block from the preset ' +
        'checkout-design.'
    );
  } else {
    console.log(chalk.green('  ✓ delivery options are rendered'));
  }

  if (!/onChange=\{/.test(props)) {
    errors.push(
      `${path.relative(path.join(__dirname, '..'), file)} renders AddAddressForm ` +
        'without an onChange handler — the form has no submit button, so the ' +
        "shopper's address never reaches checkout and Place Order can never " +
        'enable. Pass onChange={onAddressFormChange}.'
    );
  } else {
    console.log(chalk.green('  ✓ checkout address form is wired'));
  }
}

/**
 * A cart must never present a 0 shipping charge as "free".
 *
 * The cart page runs no shipping calculation — the charge depends on the
 * delivery option and address picked at checkout — so `shippingCharge` is 0
 * there for every shop. Themes kept rendering that as FREE / ফ্রি, which
 * promised free delivery to every visitor and then charged them one screen
 * later. Show a real charge, or say where it gets decided.
 */
async function validateCartShippingClaim() {
  console.log(chalk.yellow('→ Checking cart shipping claim...'));

  const dir = path.join(__dirname, '../src/themes/custom');
  const files = [
    path.join(dir, 'cart/cart-design.tsx'),
    path.join(dir, 'cart-page.tsx'),
  ].filter((f) => fs.existsSync(f));

  let flagged = false;
  for (const file of files) {
    const src = await fs.readFile(file, 'utf8');
    // `shippingCharge === 0 ? 'FREE'` and its variants, including a Bangla or
    // otherwise non-ASCII label — the string content does not matter, the
    // branch on zero does.
    const re = /shippingCharge\s*(===?|==)\s*0\s*(\?|&&)/g;
    const hits = [...src.matchAll(re)];
    for (const hit of hits) {
      const tail = src.slice(hit.index, hit.index + 220);
      if (!/free|ফ্রি|gratis|бесплат/i.test(tail)) continue;
      flagged = true;
      errors.push(
        `${path.relative(path.join(__dirname, '..'), file)} renders a 0 shipping ` +
          'charge as "free" on the cart. The cart never calculates shipping, so ' +
          'that 0 means "not calculated yet" and the promise breaks at checkout. ' +
          'Render the charge only when it is > 0, otherwise say it is decided at ' +
          'checkout.'
      );
    }
  }
  if (!flagged) console.log(chalk.green('  ✓ cart makes no free-delivery claim'));
}

/**
 * Every in-theme link to a content page must have a page behind it.
 *
 * Themes hardcode /about and /contact into their header and footer. Ship no
 * templates/about.json and the theme's own navigation 404s on every shop that
 * installs it — which is exactly what reached a live merchant.
 */
async function validateNavigationTargets() {
  console.log(chalk.yellow('→ Checking navigation targets...'));

  const themeDir = path.join(__dirname, '../src/themes/custom');
  const templatesDir = path.join(themeDir, 'templates');
  const shipped = new Set(
    (await fs.pathExists(templatesDir))
      ? (await fs.readdir(templatesDir))
          .filter((f) => f.endsWith('.json'))
          .map((f) => f.replace(/\.json$/, ''))
      : []
  );

  // Only content pages the theme itself is expected to seed. Storefront routes
  // (/cart, /search, /product/…) are the platform's and always exist.
  const CONTENT_PAGES = [
    'about',
    'contact',
    'privacy-policy',
    'terms',
    'refund-policy',
    'faq',
    'shipping-policy',
  ];

  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) return e.name === 'node_modules' ? [] : walk(full);
      return /\.(tsx?|json)$/.test(e.name) ? [full] : [];
    });

  const missing = new Map();
  if (!(await fs.pathExists(themeDir))) return;
  for (const file of walk(themeDir)) {
    if (file.includes(`${path.sep}templates${path.sep}`)) continue;
    const src = await fs.readFile(file, 'utf8');
    for (const page of CONTENT_PAGES) {
      if (shipped.has(page)) continue;
      if (!new RegExp(`["'\`]/${page}["'\`]`).test(src)) continue;
      const rel = path.relative(path.join(__dirname, '..'), file);
      if (!missing.has(page)) missing.set(page, rel);
    }
  }

  for (const [page, where] of missing) {
    errors.push(
      `${where} links to /${page} but the theme ships no templates/${page}.json — ` +
        "that link 404s on every shop using this theme. Add the template (it is " +
        'seeded as a real, editable page) or remove the link.'
    );
  }
  if (!missing.size) console.log(chalk.green('  ✓ every content link has a page'));
}

async function validateDemoCatalog() {
  const dir = path.join(__dirname, '../src/themes/custom/demo-data');

  if (!(await fs.pathExists(dir))) {
    warnings.push(
      'No demo-data/ — your demo store will use the platform\'s generic catalog, ' +
        'so product sections will not reflect this theme\'s niche'
    );
    return;
  }

  const readArray = async (file) => {
    const full = path.join(dir, file);
    if (!(await fs.pathExists(full))) return null;
    await checkBom(full, `demo-data/${file}`);
    try {
      const parsed = JSON.parse(await fs.readFile(full, 'utf8'));
      if (!Array.isArray(parsed)) {
        errors.push(`demo-data/${file} must be a JSON ARRAY of objects`);
        return null;
      }
      return parsed;
    } catch (e) {
      errors.push(`demo-data/${file} is not valid JSON: ${e.message}`);
      return null;
    }
  };

  const products = await readArray('products.json');
  if (!products) {
    errors.push(
      'demo-data/ exists but products.json is missing or unreadable — a demo ' +
        'catalog without products seeds nothing the product widgets can show'
    );
    return;
  }
  const categories = (await readArray('categories.json')) || [];
  const brands = (await readArray('brands.json')) || [];

  if (products.length > DEMO_MAX_PRODUCTS) {
    errors.push(
      `demo-data/products.json has ${products.length} products — the limit is ` +
        `${DEMO_MAX_PRODUCTS}. A demo store only has to show the theme working.`
    );
  }

  const refsOf = (rows, file) => {
    const seen = new Set();
    rows.forEach((row, i) => {
      const ref = row && row.ref;
      if (typeof ref !== 'string' || !ref.trim()) {
        errors.push(
          `demo-data/${file}[${i}] has no "ref" — every row needs a stable key ` +
            'so re-seeding updates rows instead of duplicating them'
        );
        return;
      }
      if (seen.has(ref)) {
        errors.push(`demo-data/${file}: duplicate ref "${ref}"`);
      }
      seen.add(ref);
    });
    return seen;
  };

  const categoryRefs = refsOf(categories, 'categories.json');
  const brandRefs = refsOf(brands, 'brands.json');
  refsOf(products, 'products.json');

  // every bundled image, relative to demo-data/ — the same form products reference
  const imagesDir = path.join(dir, 'images');
  const bundled = new Set();
  let totalBytes = 0;
  if (await fs.pathExists(imagesDir)) {
    for (const name of await fs.readdir(imagesDir)) {
      const stat = await fs.stat(path.join(imagesDir, name));
      if (!stat.isFile()) continue;
      bundled.add(`images/${name}`);
      totalBytes += stat.size;
      if (stat.size > DEMO_IMAGE_MAX_BYTES) {
        errors.push(
          `demo-data/images/${name} is ${Math.round(stat.size / 1024)} KB — the ` +
            `per-image limit is ${Math.round(DEMO_IMAGE_MAX_BYTES / 1024)} KB`
        );
      }
    }
  }
  if (totalBytes > DEMO_DATA_MAX_BYTES) {
    errors.push(
      `demo-data/images/ totals ${Math.round(totalBytes / 1024 / 1024)} MB — the ` +
        `limit is ${Math.round(DEMO_DATA_MAX_BYTES / 1024 / 1024)} MB. This package ` +
        'is downloaded and unzipped on every demo-store provision.'
    );
  }

  products.forEach((p, i) => {
    const at = `demo-data/products.json[${i}]`;
    if (!p || typeof p.name !== 'string' || !p.name.trim()) {
      errors.push(`${at} needs a "name"`);
    }
    if (!p || p.price == null || isNaN(Number(p.price))) {
      errors.push(`${at} needs a numeric "price"`);
    }
    for (const ref of (p && p.categoryRefs) || []) {
      if (!categoryRefs.has(ref)) {
        errors.push(
          `${at} references category "${ref}", which categories.json does not declare`
        );
      }
    }
    if (p && p.brandRef && !brandRefs.has(p.brandRef)) {
      errors.push(
        `${at} references brand "${p.brandRef}", which brands.json does not declare`
      );
    }
    const images = (p && Array.isArray(p.images) && p.images) || [];
    if (!images.length) {
      warnings.push(`${at} has no images — most themes render a blank product tile`);
    }
    for (const img of images) {
      if (/^https?:\/\//i.test(img)) {
        // An absolute URL only renders if its host is in the storefront's
        // next/image allowlist — which is our own S3/CDN and nothing else.
        // A stock-photo link (Unsplash et al) is rejected with
        // "url parameter is not allowed", so EVERY tile using one is blank on
        // the storefront and in the builder preview. A shipped theme hit
        // exactly this: 4 categories and 8 products, all invisible.
        if (!ALLOWED_IMAGE_HOSTS.some((h) => img.includes(h))) {
          errors.push(
            `${at} uses an external image (${img.slice(0, 60)}…). The storefront ` +
              'only loads images from its own CDN, so this renders blank. Bundle ' +
              'the file in demo-data/images/ and reference it as "images/<file>".'
          );
        }
        continue;
      }
      if (!bundled.has(img)) {
        errors.push(`${at} references "${img}", which is not in demo-data/images/`);
      }
    }
  });

  console.log(
    chalk.green(
      `  ✓ demo catalog: ${products.length} products, ${categories.length} categories, ` +
        `${brands.length} brands, ${bundled.size} images`
    )
  );
}

async function validateAssets() {
  console.log(chalk.yellow('→ Checking screenshots + static assets...'));

  const root = path.join(__dirname, '..');
  const customThemeDir = path.join(root, 'src/themes/custom');
  const IMG_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);

  let config = {};
  try {
    config = await fs.readJson(path.join(root, 'theme.config.json'));
  } catch {
    return; // config errors already reported by validateConfig()
  }

  // Resolve a config-declared path (screenshots use "./screenshots/x.png")
  const stripDot = (p) => p.replace(/^\.\//, '');

  // --- Marketplace thumbnail (gallery card) ---
  if (config.thumbnail) {
    const rel = stripDot(config.thumbnail);
    if (!IMG_EXT.has(path.extname(rel).toLowerCase())) {
      warnings.push(`thumbnail "${config.thumbnail}" is not an image file`);
    }
    if (!await fs.pathExists(path.join(root, rel))) {
      warnings.push(`thumbnail declared but file missing: ${rel} (add before submitting)`);
    }
  } else {
    warnings.push('No "thumbnail" in theme.config.json — recommended for the marketplace card');
  }

  // --- Marketplace screenshots (desktop/tablet/mobile/dark) ---
  const shots = config.screenshots || {};
  const shotKeys = Object.keys(shots);
  if (shotKeys.length === 0) {
    warnings.push('No "screenshots" in theme.config.json — recommended for the theme listing');
  } else {
    for (const key of shotKeys) {
      const rel = stripDot(shots[key]);
      if (!rel) continue;
      if (!IMG_EXT.has(path.extname(rel).toLowerCase())) {
        warnings.push(`screenshots.${key} "${shots[key]}" is not an image file`);
      }
      if (!await fs.pathExists(path.join(root, rel))) {
        warnings.push(`screenshots.${key} declared but file missing: ${rel} (add before submitting)`);
      }
    }
  }

  // --- Bundled static assets (banners/images shipped inside the theme) ---
  // Referenced by components via the @assets alias and shipped in dist/theme/assets.
  const assets = config.assets || {};
  const seenKeys = new Set();
  let assetCount = 0;

  for (const group of ['banners', 'images']) {
    const list = assets[group];
    if (list === undefined) continue;
    if (!Array.isArray(list)) {
      errors.push(`theme.config.json: assets.${group} must be an array`);
      continue;
    }
    list.forEach((a, i) => {
      const at = `assets.${group}[${i}]`;
      if (!a || !a.key || !a.src || !a.label) {
        errors.push(`${at} needs key, src, label`);
        return;
      }
      if (seenKeys.has(a.key)) {
        errors.push(`${at}: duplicate asset key "${a.key}"`);
      }
      seenKeys.add(a.key);
      // src must be relative to the theme root and live under assets/
      if (!/^assets\//.test(a.src) || a.src.includes('..')) {
        errors.push(`${at}.src "${a.src}" must be a path under assets/ (e.g. assets/${group}/file.jpg)`);
        return;
      }
      if (!IMG_EXT.has(path.extname(a.src).toLowerCase())) {
        warnings.push(`${at}.src "${a.src}" is not an image file`);
      }
      // assets/ lives inside the custom theme dir → shipped in dist/theme/
      if (!fs.existsSync(path.join(customThemeDir, a.src))) {
        errors.push(`${at}: file not found at src/themes/custom/${a.src}`);
      }
      assetCount++;
    });
  }

  console.log(chalk.green(`  ✓ Screenshots checked, ${assetCount} static asset(s) validated`));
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