# Landing Page Templates

Ready-made landing pages your theme ships. When a merchant activates your
theme, each `*.json` file here appears as a card in the dashboard's
**Pages → Add page → Landing page** picker (badged `Theme: <your-slug>`).
Picking one creates a new draft page of type `landing` seeded with the
template's widgets — header/footer hidden by default.

Optional — most themes ship 1–3. Delete this folder if your theme ships none.

## File format (widgets-v1)

One JSON file per template:

```json
{
  "name": "Launch Offer",
  "description": "Full-bleed hero with a countdown and product grid.",
  "widgets": [
    {
      "id": "custom-html-1",
      "name": "custom-html",
      "active": true,
      "wType": "widgets",
      "data": {
        "html": "<section class=\"lp-hero\"><h1>Big launch</h1></section>",
        "css": ".lp-hero{padding:96px 16px;text-align:center}",
        "settings": { "containerType": "full-width" }
      }
    }
  ],
  "pageSettings": { "showHeader": false, "showFooter": false }
}
```

- `name` (required) — display name shown on the picker card AND used as the
  created page's name.
- `description` (optional) — card subtitle.
- `widgets` (required array) — app-11 `PageWidget[]` format: any canonical
  widget (`custom-html`, `filter-products`, `button`, `content-editor`,
  `timeout`, …) or your theme's own `x-<slug>-*` custom widgets. Widget `id`s
  are re-minted on use, so placeholder ids are fine.
- `pageSettings` (optional) — page-level settings; `showHeader`/`showFooter`
  default to `false` for landing pages either way.

The `custom-html` widget (`data: { html, css, settings }`) is the main
building block — raw HTML plus scoped CSS. Prefix your CSS selectors
(e.g. `.lp-hero …`) so they don't leak into the rest of the page. `<script>`
tags do NOT execute.

## Authoring workflow

Easiest path: build the landing page visually in the dashboard builder
(shop 117 → Pages → Landing page), then copy the page's `widgets` array into
a file here. `npm run validate` checks JSON validity, required fields, and
that every widget name is renderable by the storefront.

## Lifecycle

Packaged at `theme/landing-templates/*.json` in the zip → synced to the
backend `theme_landing_templates` table when the theme is materialized →
served via `GET v2/purchase-theme/active/landing-templates`. Re-uploading the
theme updates/removes templates to match the package (same lifecycle as
custom widgets).
