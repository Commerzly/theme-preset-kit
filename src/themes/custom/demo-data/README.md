# Demo catalog

Everything in this folder is seeded into **your theme's demo store** when your
theme is approved. It is how your product widgets — `categories`, `new-arrival`,
`best-selling`, `filter-products`, product sliders — have anything to render.

Without it the demo store falls back to the platform's generic catalog, which
will not suit your theme's niche. A menswear theme showing baby clothes looks
worse than a menswear theme showing nothing.

This folder is **optional**, but if it exists it must be valid: `npm run validate`
checks it, and so does the server at submission.

## Where it goes

It ships automatically. `npm run build` copies this whole directory into
`dist/theme/demo-data/`, and `npm run package` zips it — nothing to configure.

## Files

```
demo-data/
  categories.json
  brands.json
  products.json
  images/          your images, referenced as "images/<file>"
```

### categories.json

```json
[{ "ref": "cat-featured", "name": "Featured", "slug": "featured", "image": "images/category-01.png" }]
```

### brands.json

```json
[{ "ref": "brand-house", "name": "House Label", "image": "images/brand-01.png" }]
```

### products.json

```json
[{
  "ref": "p-001",
  "name": "Everyday Cotton Shirt",
  "sku": "DEMO-001",
  "price": 2400,
  "comparePrice": 3200,
  "stock": 25,
  "description": "Shown on the product page.",
  "categoryRefs": ["cat-featured"],
  "brandRef": "brand-house",
  "images": ["images/product-01.png"]
}]
```

Only `ref`, `name` and `price` are required on a product.

## `ref` — why every row needs one

`ref` is your own stable key. Seeding maps `ref → the row it created`, so
re-seeding **updates** rows instead of creating a second copy of your catalog.
Refs must be unique within a file, and `categoryRefs` / `brandRef` must name a
`ref` you actually declared — a typo there means a product seeded with no
category, which is exactly the kind of thing that is invisible until a merchant
sees it.

## Images

**Bundle them in `images/`.** Absolute `https://` URLs are accepted, but stock
photo links rot — a demo store that loses its images six months from now is a
support ticket, and the storefront it produces is what merchants judge your
theme by.

Only bundle images you have the right to redistribute. They ship inside the
package the platform hosts and serves.

## Limits

| | |
|---|---|
| products | 40 |
| per image | 300 KB |
| whole folder | 15 MB |

The package is downloaded and unzipped on every demo-store provision, so this
stays small on purpose. A demo store only has to show the theme working — it is
not a real catalogue.

## Making it count

Match your templates. If your home page leads with a `categories` row of six
tiles, ship at least six categories. If your product card shows a compare-at
price, give some products a `comparePrice` so the strikethrough is visible. The
demo store is what you will be judged on at release — and once released, it is
the preview merchants see.
