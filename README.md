# Theme Preset Kit - Developer Documentation

## 🎨 Overview

This theme preset kit contains **all actual components** from `src/themes/default` and uses **Tailwind CSS** for styling. It provides a complete development environment for customizing your e-commerce theme.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Available Components](#available-components)
- [Tailwind CSS Customization](#tailwind-css-customization)
- [Building & Packaging](#building--packaging)
- [Testing](#testing)
- [Best Practices](#best-practices)

## 🚀 Quick Start

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0
- Git

### Installation

1. **Extract the preset kit:**
   ```bash
   unzip theme-preset-kit.zip
   cd theme-preset-kit
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Preview server starts at `http://localhost:3000`

4. **Start live preview:**
   ```bash
   npm run preview
   ```
   Webpack dev server with hot reload at `http://localhost:8080`

### Quick Commands

```bash
# Development
npm run dev          # Start preview server
npm run preview      # Start webpack dev server with hot reload

# Building
npm run build        # Build theme for production
npm run package      # Create uploadable theme package

# Quality
npm run validate     # Validate theme structure
npm run lint         # Run ESLint
npm run test         # Run tests

# Utilities
npm run clean        # Clean dist folder
```

## 📁 Project Structure

```
theme-preset-kit/
├── src/themes/custom/           # All components from src/themes/default
│   ├── auth/
│   │   ├── login-design.tsx
│   │   └── register-design.tsx
│   ├── cart/
│   │   └── cart-design.tsx
│   ├── checkout/
│   │   └── checkout-design.tsx
│   ├── home/
│   │   └── home-design.tsx
│   ├── store-locator/
│   │   ├── store-detail-design.tsx
│   │   └── store-locator-design.tsx
│   ├── banners-section.tsx
│   ├── blog-detail.tsx
│   ├── blog-list.tsx
│   ├── cart-page.tsx
│   ├── category-page.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   ├── hero-section.tsx
│   ├── product-card.tsx
│   ├── single-product-page.tsx
│   ├── user-dashboard.tsx
│   ├── index.ts                 # Theme exports (from default)
│   ├── styles.css               # Tailwind CSS
│   ├── assets/                  # Your custom assets
│   └── config/                  # Custom theme config
├── preview/                     # Preview environment
│   ├── pages/                   # Sample pages
│   └── mock-data/               # Sample data
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── dist/                        # Build output
```

## 🛍️ Demo catalog (`src/themes/custom/demo-data/`)

Your theme's demo store is seeded from this folder, and it is what gives your
product widgets something to render — `categories`, `new-arrival`,
`best-selling`, product sliders all show nothing on an empty store.

Optional: without it the demo store falls back to the platform's generic
catalog, which will not match your theme's niche. If the folder exists it must
be valid — `npm run validate` checks it, and so does the server at submission.

```
demo-data/
  categories.json   [{ ref, name, slug?, image? }]
  brands.json       [{ ref, name, image? }]
  products.json     [{ ref, name, price, categoryRefs[], brandRef?, images[] }]
  images/           bundled files, referenced as "images/<file>"
```

Limits: **40 products**, **300 KB per image**, **15 MB total** — the package is
unzipped on every demo-store provision. Bundle images rather than linking stock
URLs, and only bundle what you may redistribute.

See `src/themes/custom/demo-data/README.md` for the full contract, including
why every row needs a stable `ref`.

## 💻 Development Workflow

### 1. Understanding the Components

✅ **All components are already included** from `src/themes/default`:
- Same file names and structure
- Same component APIs and exports  
- Same functionality

### 2. Customization Approach

You can customize:
- **Styles**: Modify Tailwind classes in components
- **Theme colors**: Update `tailwind.config.js`
- **Layout**: Adjust component structure
- **Functionality**: Enhance existing components

### 3. Tailwind CSS Usage

Components use Tailwind classes for styling:

```tsx
// Example component with Tailwind
export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 hover:shadow-medium transition-shadow">
      <div className="aspect-product bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-primary">
          ${product.price}
        </p>
        <button className="btn btn-primary w-full mt-4">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
```

## 🧩 Available Components

All components from `src/themes/default` are included:

### 🏠 **Page Components**
- `HomeDesign` - Main home page layout
- `CategoryPage` - Product category pages  
- `SearchPage` - Search results page
- `SingleProductPage` - Individual product pages
- `CartPage` - Shopping cart page
- `CheckoutPage` - Checkout process

### 🔐 **Authentication**
- `LoginDesign` - Login form
- `RegisterDesign` - Registration form

### 🛒 **E-commerce**
- `ProductCard` - Product display cards
- `CategoryList` - Category listings
- `CartDesign` - Cart functionality
- `CheckoutDesign` - Checkout process
- `OrderConfirmationDesign` - Order confirmation

### 🎯 **Content**
- `HeroSection` - Homepage hero banners
- `BannersSection` - Promotional banners
- `BlogList` - Blog post listings
- `BlogDetail` - Individual blog posts
- `VideoSection` - Video content

### 👤 **User**
- `UserDashboard` - User account dashboard
- `UserProfile` - User profile pages
- `UserLayout` - User area layout

### 🏪 **Store Features**
- `StoreLocatorDesign` - Store finder
- `PreOrderDesign` - Pre-order functionality
- `RequestOrderDesign` - Custom order requests

## 🎨 Tailwind CSS Customization

### Theme Colors

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
        // Add your custom colors
        brand: '#your-color',
      }
    }
  }
}
```

### Custom Components

Add to `src/themes/custom/styles.css`:

```css
@layer components {
  .product-card-custom {
    @apply bg-white rounded-xl shadow-soft border border-gray-200 
           hover:shadow-medium hover:scale-105 transition-all duration-300;
  }
  
  .btn-custom {
    @apply bg-gradient-to-r from-primary to-secondary 
           text-white font-semibold py-3 px-6 rounded-lg
           hover:shadow-lg transform hover:-translate-y-1 
           transition-all duration-200;
  }
}
```

### Responsive Design

Use Tailwind's responsive prefixes:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <div className="p-4 md:p-6 lg:p-8">
    <h2 className="text-lg md:text-xl lg:text-2xl font-bold">
      Product Name
    </h2>
  </div>
</div>
```

### Dark Mode

Enable dark mode variants:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
  <button className="bg-primary hover:bg-primary-600 dark:bg-primary-400 dark:hover:bg-primary-500">
    Button
  </button>
</div>
```

## 📦 Building & Packaging

### Build Process

1. **Validate theme:**
   ```bash
   npm run validate
   ```

2. **Build for production:**
   ```bash
   npm run build
   ```
   - Compiles TypeScript
   - Processes Tailwind CSS
   - Optimizes assets
   - Creates production bundle

3. **Create theme package:**
   ```bash
   npm run package
   ```
   Creates `dist/theme.zip` with:
   - All theme components (exact same structure)
   - Compiled CSS
   - Assets
   - Configuration

### Built Theme Structure

```
dist/theme/
├── auth/
├── cart/
├── checkout/
├── home/
├── store-locator/
├── *.tsx                       # All component files
├── index.ts                    # Theme exports
├── styles.css                  # Compiled Tailwind CSS
└── assets/                     # Optimized assets
```

## 🧪 Testing

### Component Testing

Test components with Tailwind classes:

```typescript
import { render } from '@testing-library/react';
import ProductCard from './product-card';

test('ProductCard renders with correct Tailwind classes', () => {
  const { container } = render(
    <ProductCard product={mockProduct} />
  );
  
  expect(container.firstChild).toHaveClass('bg-white', 'rounded-lg', 'shadow-soft');
});
```

### Visual Testing

1. Start preview: `npm run preview`
2. Test responsive breakpoints
3. Check dark mode: Toggle in preview
4. Validate Tailwind utilities

## ✅ Best Practices

### Tailwind CSS

1. **Use Tailwind utilities** instead of custom CSS
2. **Define custom components** in `styles.css` `@layer components`
3. **Use design tokens** from `tailwind.config.js`
4. **Leverage responsive prefixes** (`sm:`, `md:`, `lg:`)
5. **Implement dark mode** with `dark:` prefix

### Component Customization

1. **Maintain original component APIs** - don't change props
2. **Enhance with Tailwind classes** - replace/add styling
3. **Keep same file structure** - same names and exports
4. **Add new functionality** - extend, don't replace

### Performance

1. **Use PurgeCSS** (built into Tailwind) to remove unused styles
2. **Optimize images** in assets folder
3. **Use CSS custom properties** for dynamic theming
4. **Minimize JavaScript bundles**

### Code Quality

1. **Follow component patterns** from default theme
2. **Use TypeScript interfaces** consistently  
3. **Apply consistent class ordering** (Tailwind recommended order)
4. **Document customizations** in comments

## 🔧 Configuration Files

### tailwind.config.js
Customize colors, fonts, spacing, and add plugins

### postcss.config.js  
PostCSS configuration for Tailwind processing

### src/themes/custom/styles.css
Main CSS file with Tailwind imports and custom layers

### theme.config.json
Theme metadata and configuration

## 🚀 Deployment

1. **Final validation**: `npm run validate`
2. **Create package**: `npm run package` 
3. **Upload**: Submit `dist/theme.zip`
4. **Deployment**: Theme maintains exact same structure as default

## 💡 Key Features

- ✅ **Exact same components** as `src/themes/default`
- ✅ **Tailwind CSS** for modern utility-first styling
- ✅ **Same file structure** when built
- ✅ **Hot reload** development experience  
- ✅ **Dark mode ready**
- ✅ **Responsive design** utilities
- ✅ **Production optimized** builds
- ✅ **Component library** with real functionality

---

**Happy Theme Development! 🎨**

Build beautiful, custom themes while maintaining full compatibility with the existing system.