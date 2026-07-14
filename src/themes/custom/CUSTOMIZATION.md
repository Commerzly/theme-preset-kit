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

## Product-card colors (merchant overrides)

Merchants can recolor product cards without touching theme code. Your card must
**honor** those colors when set, and **keep its own design** when they aren't.

**The 11 keys** — same names in both layers:

`cardBgColor`, `cardBorderColor`, `titleColor`, `priceColor`, `salePriceColor`,
`addToCartBgColor`, `addToCartTextColor`, `buyNowBgColor`, `buyNowTextColor`,
`discountTagBgColor`, `discountTagTextColor`

**Two layers, resolved for you** by `useProductCardStyle(settings)`:

| Precedence | Layer | Where the merchant sets it |
|-----------:|-------|----------------------------|
| 1 (wins) | **per-section** — the widget's own `settings` | Page builder → the section's *Product card style* panel |
| 2 | **theme-wide** — `theme-settings.settings.productSettings` | Dashboard → Online Shop → Appearance |
| 3 | **theme default** — your Tailwind classes / `config/*` | your `.tsx` code |

**The rule:** every returned value is `string | undefined`. `undefined` means the
merchant set nothing, so it **MUST be a no-op** — apply the values as *optional
inline overrides on top of* your existing markup. Never delete a Tailwind class
or a color token to "make room" for them: an inline `style` of `undefined` is
ignored by React, so the class still wins and your design survives untouched.

```tsx
import { useProductCardStyle, type ResolvedProductCardStyle } from "../imports";

const ProductCard = ({ settings, prices, discountText, ... }: ProductCardProps) => {
  const cardStyle = useProductCardStyle(settings);

  return (
    // keep every class; the style prop only *adds* when the merchant set something
    <div
      className="bg-white border-2 border-ink rounded-xl"
      style={{
        backgroundColor: cardStyle.card.bg,
        borderColor: cardStyle.card.border,
      }}>

      {discountText && (
        <div
          className="bg-magenta text-white"
          style={{
            backgroundColor: cardStyle.discountTag.bg,
            color: cardStyle.discountTag.text,
          }}>
          {discountText}
        </div>
      )}

      <h4 className="text-ink font-bold" style={{ color: cardStyle.title.color }}>
        {product.name}
      </h4>

      {/* on a discounted product the live figure uses saleColor; the
          struck-through original keeps the theme's muted color */}
      <span
        className="text-ink font-bold"
        style={{
          color: isDiscounted
            ? cardStyle.price.saleColor ?? cardStyle.price.color
            : cardStyle.price.color,
        }}>
        {currency(prices.price)}
      </span>

      <AnimatedButton
        btnType="gray"
        isAddToCart
        bgColor={cardStyle.addToCart.bg}
        textColor={cardStyle.addToCart.text}
        hoverBgColor={cardStyle.addToCart.hoverBg}>
        Add to Cart
      </AnimatedButton>

      <AnimatedButton
        btnType="secondary"
        bgColor={cardStyle.buyNow.bg}
        textColor={cardStyle.buyNow.text}
        hoverBgColor={cardStyle.buyNow.hoverBg}>
        Buy Now
      </AnimatedButton>
    </div>
  );
};
```

Notes:

- The hook derives a sensible **hover** background (`addToCart.hoverBg`,
  `buyNow.hoverBg`) and a contrasting **text** color when the merchant gave a
  background but no text color — you don't compute those.
- If the merchant sets only a background, `AnimatedButton` falls back to its own
  Tailwind hover; pass `hoverBgColor` so the override hovers correctly.
- The legacy key `discountTagBGColor` (capital `BG`) is still honored by the hook.
- `product-card.tsx` in this kit is already wired end to end — copy its shape.

## Workflow

1. Edit the `.tsx` designs and `config/*` for the look.
2. Edit/add the JSON in `header-footer/`, `templates/`, `checkout-fields/` for the
   defaults.
3. `npm run validate && npm run build && npm run package`.
4. On theme apply, these defaults seed into the merchant's shop; the merchant
   tweaks them in the dashboard (Online Shop → Headers / Footers / Default pages /
   Checkout settings).

Each folder has its own `README.md` with the exact file shapes.
