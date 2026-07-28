# Header & Footer — Builder Guideline & Samples

This folder ships a **reference header and footer** for the in-dashboard
**Header / Footer Builder** (Shop Dashboard, app 11 → `Online Shop → Headers /
Footers`). Use them as a starting point when authoring a theme's default header
and footer.

> The rest of this theme kit is **component-based** (React `.tsx` rendered with
> props — see `../header.tsx`, `../footer.tsx`). The Header/Footer Builder is a
> separate, **config-based** system: the merchant composes a header/footer
> visually and it is compiled to a self-contained HTML + CSS blob the storefront
> injects verbatim. The samples here are for that builder, not the React theme.

## Files

| File | What it is |
|------|------------|
| `sample-header.json` | A complete header `settings` object (`{ config, content, styles }`) |
| `sample-footer.json` | A complete footer `settings` object (`{ config, content, styles }`) |

Each file is exactly what the builder persists to the Header/Footer entity's
`settings` field. The storefront renders from `content` + `styles` only; `config`
is what the builder edits.

## The persisted shape

```jsonc
{
  "config":  { /* HeaderConfig | FooterConfig — what the builder edits */ },
  "content": "<header …>…</header>",   // self-contained HTML, scoped to .ch-scope / .cf-scope
  "styles":  ".ch-scope … { … }"        // scoped CSS, no global leakage
}
```

`content` and `styles` are **generated** — never hand-edit them. Edit `config` in
the builder and it recompiles both on save.

---

## Header model — zones + elements

A header is three zones (`left`, `center`, `right`); each zone holds an ordered
list of **elements**. This is the flexible authoring model (legacy fixed-field
headers are auto-upgraded on load).

```jsonc
"elements": {
  "left":   [ { "id": "logo-1", "type": "logo", "logoType": "text", "text": "Aurora", "height": 32 } ],
  "center": [ { "id": "menu-1", "type": "menu", "variant": "plain", "source": "static",
                "gap": 28, "items": [ { "label": "Home", "url": "/" } ] } ],
  "right":  [ { "id": "search-1", "type": "search", "variant": "icon", "placeholder": "Search…", "categories": [] },
              { "id": "act-1", "type": "action", "action": "cart" },
              { "id": "btn-1", "type": "button", "variant": "solid", "label": "Sale", "url": "/categories", "background": "#e11d48", "color": "#ffffff" } ]
}
```

**Element types:** `logo`, `menu`, `search`, `button`, `text`, `text-link`,
`icon-link`, `image`, `action` (account / wishlist / cart), `phone`.

A `menu` element may be `"source": "static"` (custom links) or `"source":
"dynamic"` (bound to a shop menu by `menuSlug`).

---

## Footer model — flexible column grid + widgets

A footer is a **grid of columns**; each column holds an ordered list of
**widgets**. The grid width is controlled by `columnCount`.

```jsonc
"columnCount": 4,          // 0 = responsive auto-fit; 1–6 = fixed columns
"cols": [
  { "id": "col-1", "elements": [
      { "id": "h-1", "type": "heading", "text": "Aurora" },
      { "id": "t-1", "type": "text", "text": "Quality products, delivered fast." },
      { "id": "s-1", "type": "social", "facebook": "https://…", "instagram": "https://…" }
  ] },
  { "id": "col-2", "elements": [
      { "id": "h-2", "type": "heading", "text": "Shop" },
      { "id": "l-1", "type": "links", "links": [ { "label": "All products", "url": "/categories" } ] }
  ] },
  { "id": "col-4", "elements": [
      { "id": "n-1", "type": "newsletter", "title": "Newsletter",
        "placeholder": "Enter your email", "buttonLabel": "Subscribe" }
  ] }
],
"copyright": "© {year} Aurora. All rights reserved."   // {year} → current year
```

**Widget types:** `heading`, `text`, `links`, `menu` (static or dynamic shop
menu), `image`, `newsletter`, `social`, `html` (raw HTML escape hatch).

**`columnCount`:**

- `0` (or omitted) → responsive auto-fit (`repeat(auto-fit, minmax(180px, 1fr))`)
- `1`–`6` → that many equal-width columns per row

The grid collapses to 2 columns ≤ 768px and 1 column ≤ 480px automatically.

`copyright` renders as a bottom bar under the grid; leave it empty to hide it.

---

## Authoring guidelines

- **Keep the header light** — one logo, one menu, a search + a couple of action
  icons. Avoid more than ~5 elements per zone or it wraps on tablet.
- **3–5 footer columns** reads best. Lead with a brand column (heading + text +
  social), follow with link columns, end with newsletter.
- **Colors:** set `background` / `color` / `mutedColor` on the footer config;
  link and social colors derive from `mutedColor` (hover → `color`).
- **Images** (logo / footer image widgets) store a media slug in `src`; the
  builder resolves it to a full S3 URL at compile time. Don't paste absolute URLs.
- **Don't edit `content` / `styles`** in these files — re-author via the builder
  and re-export if you need different samples.

## How to use a sample

1. Open the builder (app 11 → `Online Shop → Headers` or `Footers`), create a
   new header/footer.
2. Either rebuild it visually to match, or seed the entity's `settings` with the
   JSON here (paste `config`, save — the builder regenerates `content`/`styles`).
3. Click **Set as default** to make it the storefront's default for all pages.

See the full developer guide: app 12 (`developer-doc`) → **Header / Footer
Builder**.
