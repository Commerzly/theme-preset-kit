# Default page templates — builder section layouts

This folder ships the **default layout** for the storefront's system pages
(product, category, search, …) as data the merchant's visual builder can then
reorder, toggle, and restyle. It complements the React page designs
(`../single-product-page.tsx`, `../category-page.tsx`, …): the `.tsx` files
control **how a section looks**, these JSON files control **which sections show
and in what order**.

## File shape

One JSON per system page type. Each is a builder **page template**:

```jsonc
{
  "schemaVersion": 1,         // bump-safe contract version (stamped on publish)
  "type": "product",          // system page type (the route it customises)
  "name": "Product page",
  "status": "published",
  "settings": {},             // page-level: bg, padding, customCSS, … (optional)
  "widgets": [                // ordered list of SECTIONS
    { "id": "...", "name": "<section-type>", "active": true, "data": { "settings": {} } }
  ]
}
```

A **section** reuses the builder widget shape: `name` is the section type the
storefront renders, `active` toggles it, `data.settings` holds its options.
Every section also accepts shared style settings: `containerType`
(`container` | `full-width`), `paddingTop`, `paddingBottom`, `bgColor`.

## Implemented pages & their sections

| File | `type` | Sections (★ = required) | Notes |
|------|--------|--------------------------|-------|
| `product.json` | `product` | ★ `product.main`, `product.related` | related: `title`, `limit`, `source` (`category`\|`brand`) |
| `category.json` | `category` | `category.featured`, ★ `category.main` | featured: `title`, `limit` |
| `search.json` | `search` | ★ `search.main` | — |
| `search-landing.json` | `search-landing` | — | any widgets |
| `order-confirmation.json` | `order-confirmation` | ★ `order-confirmation.main`, `order-confirmation.details`, `order-confirmation.recommendations` | details echoes submitted checkout fields; reco: `title`, `limit` |
| `wishlist.json` | `wishlist` | ★ `wishlist.main` | — |
| `not-found.json` | `not-found` | ★ `not-found.main` | fields: `title`, `message`, `buttonLabel`, `buttonUrl` |

Required sections can be toggled off but not deleted. `cart`, `checkout`, `login`,
`register` and `account` are not section-customisable yet (the storefront keeps
its hardcoded page; the builder shows them as "Coming soon").

## `home.json` — and the widgets that need a source rule

`home.json` is the odd one out: it is not a system page but the theme's **home
page**, a free-form list of the same widgets a merchant can drop on any page.

Two of those widgets — **`categories`** and **`brand-list`** — normally render an
explicit selection the merchant picked in the builder. A theme cannot make that
selection: you author `home.json` **before the shop it will be installed on
exists**, so there are no category or brand ids to name. Say so explicitly:

```jsonc
{
  "id": "my-theme-home-categories",
  "name": "categories",
  "active": true,
  "data": {
    "settings": {
      "source": "all",   // "all" = the shop's own categories. Always set this.
      "limit": 6,        // cap for the "all" case (default 12)
      "col": 6,
      "gap": 16
    }
  }
}
```

`brand-list` takes the same two settings.

| `settings.source` | Renders |
|---|---|
| `"all"` | the shop's own categories / brands, capped by `limit` |
| `"manual"` | only the merchant's explicit pick |
| *omitted* | inferred — a saved pick means `manual`, no pick means `all` |

The inferred case exists so pages built before the setting existed keep working.
**Do not rely on it in a theme:** set `"source": "all"` and your intent survives
a merchant opening the section in the builder. Omitting it also leaves the
builder's "Categories to show" dropdown blank, which reads as unconfigured.

If the shop genuinely has no categories, the section renders nothing rather than
an empty band — that is correct, not a bug.

## How it renders

The storefront route fetches `pages/templates/{type}.json` from S3. If present, it
renders the sections in order via the section component map, passing each the
route context (e.g. the current product). If absent, it falls back to the
hardcoded theme page — so a partial theme still works, and pages roll out one at
a time.

## Custom checkout fields

Merchant-defined checkout questions (gift message, delivery note, …) that persist
to the order live in a sibling folder: see `../checkout-fields/`.

## Shipping these in a theme

1. Edit / add a template JSON here (and tune the matching `.tsx` design for look).
2. `npm run validate && npm run build && npm run package`.
3. On theme apply, the templates seed into the merchant's shop; the merchant can
   further customise them in the dashboard (Online Shop → Default pages).

Full developer reference: app 12 (`developer-doc`) → **Default page builder**.

## `search-landing.json` — the search page before anything is typed

`search.json` is the **results** page: it renders `search.main` for a query the
shopper has already entered. `search-landing.json` is what they see at `/search`
with an empty box.

It is an ordinary widget page, not a section page — put whatever is worth
pointing a shopper at on it: a `categories` row, `trending-products`, a banner.
Optional: without it the platform renders a built-in landing built from the
shop's own categories and brands, so nothing is broken by leaving it out.

Merchants can edit it in the builder like any other system page, so treat what
you ship as a starting point rather than a fixed design.
