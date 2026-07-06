# Storefront customization — what a theme can ship

Beyond the page-design `.tsx` files and `config/*` (colors, typography, spacing),
a theme can ship **data** that drives the merchant's no-code builders. Three
independent systems:

| Feature | Folder | What it controls | Docs |
|---------|--------|------------------|------|
| **Header / Footer** | `header-footer/` | Compiled header & footer (zones/elements; footer = flexible column grid of widgets) | app 12 → *Header / Footer Builder* |
| **Default page layouts** | `templates/` | Which **sections** show, and in what order, on system pages (product, category, search, order-confirmation, wishlist, 404) | app 12 → *Default page builder* |
| **Custom checkout fields** | `checkout-fields/` | Extra checkout questions whose answers persist on the order | app 12 → *Custom checkout fields* |

## How they relate to the `.tsx` designs

- The `.tsx` page components (`single-product-page.tsx`, `category-page.tsx`, …)
  and `config/*` control **how things look**.
- `header-footer/`, `templates/`, and `checkout-fields/` control **what shows,
  in what order, and what data is collected** — edited by merchants in the
  dashboard after the theme is applied.

Look (`.tsx` + config) is the theme developer's job; layout/section/field choices
are the merchant's — your shipped JSON is just the sensible default they start from.

## Workflow

1. Edit the `.tsx` designs and `config/*` for the look.
2. Edit/add the JSON in `header-footer/`, `templates/`, `checkout-fields/` for the
   defaults.
3. `npm run validate && npm run build && npm run package`.
4. On theme apply, these defaults seed into the merchant's shop; the merchant
   tweaks them in the dashboard (Online Shop → Headers / Footers / Default pages /
   Checkout settings).

Each folder has its own `README.md` with the exact file shapes.
