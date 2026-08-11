# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **theme preset kit** for creating custom e-commerce store themes. It contains all the actual components from `src/themes/default` configured with **Tailwind CSS** for modern utility-first styling. The project provides a complete development environment for customizing themes while maintaining compatibility with the existing theme system.

## Essential Commands

```bash
# Development
npm run dev          # Start preview server (http://localhost:3000)
npm run preview      # Start webpack dev server with hot reload (http://localhost:8080)

# Building & Packaging
npm run build        # Build theme for production (compiles TypeScript, processes Tailwind CSS)
npm run package      # Create uploadable theme.zip package (runs validate + build + package)
npm run validate     # Validate theme structure and components

# Code Quality
npm run lint         # Run ESLint on src files
npm run test         # Run Jest tests
npm run clean        # Clean dist folder
```

## Architecture Overview

### Theme Structure
- **Source**: `src/themes/custom/` - Contains all customizable theme components
- **Built Output**: `dist/theme/` - Production-ready theme matching original structure
- **Components**: Exact same file names and API as `src/themes/default`
- **Styling**: Tailwind CSS with utility-first approach

### Key Directories
- `src/themes/custom/` - Main theme components (mirrors default theme structure)
- `src/themes/custom/auth/` - Authentication components (login, register)
- `src/themes/custom/cart/` - Shopping cart functionality
- `src/themes/custom/checkout/` - Checkout process components
- `src/themes/custom/home/` - Homepage layout components
- `src/themes/custom/store-locator/` - Store finder functionality
- `preview/` - Development preview environment with mock data
- `scripts/` - Build, validation, and packaging scripts

### Component Export System
All theme components are exported through `src/themes/custom/index.ts` following the exact same pattern as the default theme:

```typescript
export { default as SingleProductPage } from "./single-product-page";
export { default as ProductTopSection } from "./product-top-section";
// ... other components
```

## Development Workflow

### Theme Customization
1. **Maintain Compatibility**: Keep same file names, component APIs, and export patterns
2. **Tailwind First**: Use Tailwind utility classes for styling instead of custom CSS
3. **Responsive Design**: Leverage Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
4. **Component Enhancement**: Add functionality but don't break existing props/interfaces

### Styling Architecture
- **Primary CSS**: `src/themes/custom/styles.css` - Main Tailwind imports and custom layers
- **Configuration**: `tailwind.config.js` - Theme colors, fonts, spacing, animations
- **Custom Components**: Add to `@layer components` in styles.css
- **Theme Colors**: Extend in tailwind.config.js (primary, secondary, accent schemes)

### Build Process
1. **TypeScript Compilation**: Converts TSX components to JS
2. **Tailwind Processing**: Processes and optimizes CSS utilities
3. **Webpack Bundling**: Creates optimized bundles with hot reload support
4. **Theme Packaging**: Copies files with exact default theme structure
5. **Validation**: Ensures all required components and structure exist

## Configuration Files

### Key Config Files
- `theme.config.json` - Theme metadata, features, color schemes, typography
- `tailwind.config.js` - Tailwind customization (colors, fonts, animations, plugins)
- `postcss.config.js` - PostCSS processing for Tailwind
- `webpack.config.js` - Build configuration with TypeScript, CSS processing
- `tsconfig.json` - TypeScript compiler configuration

### Webpack Aliases
```javascript
'@theme': 'src/themes/custom',
'@components': 'src/themes/custom',
'@styles': 'src/themes/custom',
'@config': 'src/themes/custom/config',
'@assets': 'src/themes/custom/assets'
```

## Component Patterns

### Tailwind Usage Examples
```tsx
// Product Card with Tailwind
<div className="bg-white rounded-lg shadow-soft border border-gray-200 hover:shadow-medium transition-shadow">
  <div className="aspect-product bg-gray-100">
    <img className="w-full h-full object-cover" />
  </div>
  <div className="p-4">
    <button className="btn btn-primary w-full mt-4">Add to Cart</button>
  </div>
</div>
```

### Shopper-facing errors are inline, never `alert()`

Anything the shopper can act on — a refused coupon, a rejected field — renders
next to the control it belongs to and stays there. A browser dialog interrupts
checkout, and once dismissed leaves no record of what was wrong.

`checkout/checkout-design.tsx` already implements this for the coupon field.
Restyle the `<p role="alert">` to your palette; do not remove it.

```tsx
const [couponError, setCouponError] = useState<string | null>(null);

// in the submit handler
setCouponError(null);
const result = await onApplyCouponCode(couponInput.trim());
if (result.success) setCouponInput('');
else setCouponError(result.error || 'Could not apply this coupon');

// under the field — and clear it in the input's onChange
{couponError && (
  <p role="alert" aria-live="polite" className="mt-2 text-sm text-[#b3261e]">
    {couponError}
  </p>
)}
```

If your promo form sits in a flex column with a large `gap`, wrap the form and
the message together — otherwise the error floats far from the field.

### Custom Component Classes (in styles.css)
```css
@layer components {
  .btn-primary {
    @apply bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200;
  }
}
```

## Testing & Validation

### Preview Environment
- Mock data in `preview/mock-data/` for testing components
- Sample pages in `preview/pages/` showing component usage
- Hot reload development server for instant feedback

### Validation Process
- `npm run validate` checks component structure, exports, and required files
- Build validation ensures TypeScript compilation success
- Theme structure validation confirms compatibility with default theme

## Deployment Requirements

### Pre-deployment Checklist
1. All components maintain same APIs as default theme
2. Required directories exist: auth/, cart/, checkout/, home/, store-locator/
3. Essential files present: index.ts, styles.css
4. Build succeeds without errors: `npm run build`
5. Validation passes: `npm run validate`
6. Package creation successful: `npm run package`

### Output Structure
Built theme in `dist/theme/` maintains exact file structure as original theme:
- Same component file names and paths
- Same export patterns and interfaces
- Compiled and optimized CSS and JS
- Theme configuration and metadata

## Development Best Practices

### Code Standards
- Follow existing TypeScript interfaces and component patterns
- Use Tailwind utility classes over custom CSS when possible
- Maintain responsive design with Tailwind breakpoint prefixes
- Keep component props compatible with default theme APIs

### Performance Considerations
- Tailwind's PurgeCSS automatically removes unused styles
- Webpack code splitting for optimal bundle sizes
- Image and asset optimization through webpack loaders
- CSS minification in production builds

## Common Tasks

### Adding New Colors
Edit `tailwind.config.js` theme.extend.colors section

### Creating Custom Components
Add CSS classes in `@layer components` in `styles.css`

### Modifying Existing Components
Edit files in `src/themes/custom/` while maintaining original APIs.

**Exception — product widgets own no geometry.** The 7 product widgets
(`trending-products`, `popular-products`, `new-arrival`, `featured-products`
[= `product-slider`], `filter-products`, `three-banner-products`, and
`best-selling` which delegates to trending) render through a single SHARED
layout in the storefront (`src/components/product/widgets/<widget>-layout.tsx`).
In this kit their `src/themes/custom/<widget>.tsx` files are one-line
re-exports of that shared layout — do NOT add geometry to them. Theme authors
customize how these widgets look ONLY via `product-card.tsx` and the
product-card style contract (see `src/themes/custom/CUSTOMIZATION.md`). This
keeps every theme's product widgets pixel-identical in structure (e.g. trending
= 4 products left / feature image centered / 4 right) and prevents the
per-theme divergence that dropped merchant settings on the storefront.

### Shipping Landing Page Templates
Place ready-made landing pages in `src/themes/custom/landing-templates/*.json`
(widgets-v1 format: `{ name, description?, widgets[], pageSettings? }`). Each
becomes a card in the merchant dashboard's "New landing page" picker while the
theme is active. Widgets may be any canonical widget (`custom-html` is the main
block — raw HTML + scoped CSS) or the theme's own `x-<slug>-*` widgets.
Optional; `npm run validate` checks format + widget names. See
`src/themes/custom/landing-templates/README.md`.

### Adding Assets
Place bundled banners/images in `src/themes/custom/assets/` (`banners/`, `images/`) —
copied to `dist/theme/assets/` and referenced via the `@assets` alias. Optionally list
them under `assets.banners[]` / `assets.images[]` in `theme.config.json`. Marketplace
preview images (thumbnail + screenshots) go in the root `screenshots/` folder, declared
via `thumbnail` / `screenshots` in `theme.config.json`. See `screenshots/README.md` and
`src/themes/custom/assets/README.md`.

### Preview Changes
Use `npm run preview` for hot-reload development environment

## Technology Stack
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with PostCSS
- **Build**: Webpack 5 with TypeScript compilation
- **State**: Zustand for state management
- **HTTP**: Axios for API calls
- **Forms**: React Hook Form
- **Animation**: Framer Motion
- **UI Components**: React Icons, Swiper carousel