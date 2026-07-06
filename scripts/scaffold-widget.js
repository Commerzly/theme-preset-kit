#!/usr/bin/env node
// =============================================================================
// SCAFFOLD A CUSTOM THEME WIDGET
//
//   npm run scaffold:widget x-<themeSlug>-<name>
//   e.g. npm run scaffold:widget x-aurora-hero
//
// Creates src/themes/custom/widgets/<name>/{widget.json,index.tsx} and
// registers the export in src/themes/custom/widgets/index.ts. The widget.json
// definition drives the merchant dashboard's gallery + settings panel; the
// index.tsx component is what the storefront renders (compiled in at
// integration time). See schemas/widget-def.schema.json for the full def spec.
// =============================================================================

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

const ROOT = path.join(__dirname, '..');
const WIDGETS_DIR = path.join(ROOT, 'src/themes/custom/widgets');

async function main() {
  const name = process.argv[2];
  if (!name) {
    console.error(chalk.red('Usage: npm run scaffold:widget x-<themeSlug>-<name>'));
    process.exit(1);
  }

  const config = await fs.readJson(path.join(ROOT, 'theme.config.json'));
  const slug = config.slug;
  const re = new RegExp(`^x-${slug}-[a-z0-9][a-z0-9-]*$`);
  if (!re.test(name)) {
    console.error(
      chalk.red(`Widget name must match x-${slug}-<name> (lowercase/hyphens). Got: ${name}`)
    );
    process.exit(1);
  }

  const dir = path.join(WIDGETS_DIR, name);
  if (await fs.pathExists(dir)) {
    console.error(chalk.red(`Widget already exists: ${path.relative(ROOT, dir)}`));
    process.exit(1);
  }
  await fs.ensureDir(dir);

  const pretty = name
    .replace(`x-${slug}-`, '')
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
  const componentName = pretty.replace(/\s+/g, '');

  // widget.json — builder-facing definition (gallery + settings panel)
  await fs.writeJson(
    path.join(dir, 'widget.json'),
    {
      name,
      label: pretty,
      icon: 'Sparkles',
      description: `${pretty} widget from the ${config.name} theme`,
      version: '1.0.0',
      defaults: {
        settings: {
          title: pretty,
          text: '',
          bgColor: '',
        },
      },
      fields: [
        { path: 'settings.title', label: 'Title', type: 'text', group: 'content' },
        { path: 'settings.text', label: 'Text', type: 'textarea', group: 'content' },
        { path: 'settings.bgColor', label: 'Background color', type: 'color', group: 'advanced' },
      ],
    },
    { spaces: 2 }
  );

  // index.tsx — the storefront render component
  await fs.writeFile(
    path.join(dir, 'index.tsx'),
    `"use client";

// ${pretty} — custom widget of the "${slug}" theme.
// Rendered by the storefront when a merchant drops it onto a page while this
// theme is active. Props: the builder widget object ({ id, name, data }) —
// read your settings from widget.data.settings (shape = widget.json defaults).

interface WidgetProps {
  widget: {
    id: string;
    name: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: { settings?: Record<string, any> };
  };
}

export default function ${componentName}({ widget }: WidgetProps) {
  const s = widget?.data?.settings || {};
  return (
    <section
      className="w-full py-8"
      style={s.bgColor ? { backgroundColor: s.bgColor } : undefined}
    >
      <div className="mx-auto max-w-7xl px-4">
        {s.title && <h2 className="text-2xl font-bold">{s.title}</h2>}
        {s.text && <p className="mt-2 text-gray-600">{s.text}</p>}
      </div>
    </section>
  );
}
`
  );

  // register in widgets/index.ts (create if missing)
  // named exports can't contain hyphens — use an object map instead
  const indexPath = path.join(WIDGETS_DIR, 'index.ts');
  const mapLine = `\t"${name}": ${componentName},`;
  const importLine = `import ${componentName} from "./${name}";`;

  if (await fs.pathExists(indexPath)) {
    let src = await fs.readFile(indexPath, 'utf8');
    if (!src.includes(`"./${name}"`)) {
      src = `${importLine}\n${src}`;
      src = src.replace(/(export const themeWidgets[^{]*\{)/, `$1\n${mapLine}`);
      await fs.writeFile(indexPath, src);
    }
  } else {
    await fs.writeFile(
      indexPath,
      `// Custom widgets of this theme — name → component map. The storefront's
// integrate script turns this into its per-theme widget map; keys MUST match
// each widget.json "name".
${importLine}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const themeWidgets: Record<string, any> = {
${mapLine}
};

export default themeWidgets;
`
    );
  }

  console.log(chalk.green(`✅ Scaffolded ${name}`));
  console.log(`   ${path.relative(ROOT, path.join(dir, 'widget.json'))}`);
  console.log(`   ${path.relative(ROOT, path.join(dir, 'index.tsx'))}`);
  console.log(`   registered in src/themes/custom/widgets/index.ts`);
}

main().catch((e) => {
  console.error(chalk.red(e.stack || e.message));
  process.exit(1);
});
