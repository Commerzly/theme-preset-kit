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

  // widget.json — builder-facing definition (gallery + settings panel).
  //
  // LAW 5: `defaults` must carry a REAL, presentable value for EVERY declared
  // field (never `image: ""` — an empty image renders as a blank box on a
  // fresh storefront AND an empty builder panel). The dashboard back-fills
  // empty widget instances from these defaults, so they are exactly what the
  // merchant sees and edits — keep the component's per-field fallbacks equal
  // to them.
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
          text: 'A short supporting line for this section.',
          image:
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
          ctaLabel: 'Shop now',
          ctaHref: '/categories',
          bgColor: '#ffffff',
        },
      },
      fields: [
        { path: 'settings.title', label: 'Title', type: 'text', group: 'content' },
        { path: 'settings.text', label: 'Text', type: 'textarea', group: 'content' },
        { path: 'settings.image', label: 'Image', type: 'media', group: 'content' },
        { path: 'settings.ctaLabel', label: 'Button text', type: 'text', group: 'content' },
        { path: 'settings.ctaHref', label: 'Button link', type: 'link', group: 'content' },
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
//
// PORTABILITY LAWS (violations pass tsc/build but break on the live store):
//  - Law 1: style with arbitrary Tailwind literals (bg-[#hex], text-[16px]) —
//    NEVER config-token classes (bg-primary/font-display); the storefront
//    compiles this file with ITS OWN Tailwind and ignores the kit's config.
//  - Law 4b: media-picker values are shop-relative S3 keys — ALWAYS render
//    them through widgetMedia() below; raw values 404 the moment a merchant
//    picks their own image (absolute-URL defaults hide the bug in preview).
//  - Law 5: keep every \`s.x || fallback\` equal to widget.json defaults, and
//    give template instances of this widget FULL data (never settings:{}).

import { getS3ImageUrl } from "../../../imports";

// Resolve a media value: shop-relative S3 key → absolute media URL;
// absolute URLs (e.g. the widget.json placeholder defaults) pass through.
const widgetMedia = (src?: string): string =>
  src ? getS3ImageUrl(src, "MEDIA") : "";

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
  // Per-field fallbacks — keep these EQUAL to widget.json defaults (Law 5).
  const title = s.title || ${JSON.stringify(pretty)};
  const text = s.text || "A short supporting line for this section.";
  const image = widgetMedia(s.image);
  const ctaLabel = s.ctaLabel || "Shop now";
  const ctaHref = s.ctaHref || "/categories";

  return (
    <section
      className="w-full py-10"
      style={s.bgColor ? { backgroundColor: s.bgColor } : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-[28px] font-bold text-[#191016]">{title}</h2>
          {text && <p className="mt-3 text-[15px] leading-[24px] text-[#6f6259]">{text}</p>}
          {ctaLabel && (
            <a
              href={ctaHref}
              className="mt-6 inline-block rounded-full bg-[#d6006e] px-7 py-3 text-[13px] font-bold uppercase tracking-[0.08em] text-white hover:bg-[#b8005f] transition-colors"
            >
              {ctaLabel}
            </a>
          )}
        </div>
        <div
          className="aspect-[4/3] rounded-[12px] border-2 border-[#191016] bg-cover bg-center"
          style={{ backgroundImage: image ? \`url('\${image}')\` : "linear-gradient(135deg,#faf6f1,#efe7dd)" }}
        />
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
