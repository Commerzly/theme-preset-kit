// =============================================================================
// DEFAULT THEME EXPORTS
// =============================================================================

// Single Product Page Components
export { default as SingleProductPage } from "./single-product-page";
export { default as ProductTopSection } from "./product-top-section";
export { default as ProductDescriptionSection } from "./product-description-section";

// Category Components
export { default as CategoryList } from "./category-list";
export { default as CategoryPage } from "./category-page";

// Existing Theme Components
export { default as BannersSection } from "./banners-section";
export { default as PopularProducts } from "./popular-products";

// Optional theme-overridable modules — the storefront falls back to the
// DEFAULT theme's version when a theme doesn't ship these, which renders a
// default-styled section mid-page. Keep + restyle them (templates use both).
export { default as Services } from "./services";
export { default as NewArrival } from "./new-arrival";

// Add more theme component exports as needed