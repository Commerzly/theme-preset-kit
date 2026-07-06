// =============================================================================
// MOCK SHOP STORE FOR THEME PREVIEW
// =============================================================================
// Kit-local stand-in for app 03's `@/stores/shop-store` selectors.
// Only the exported API (names + call signatures) must match — at integration
// time the real store wins because the theme zip only ships theme files.

const mockShopConfig: any = {
  shopName: 'Demo Shop',
  themeSlug: 'custom',
  settings: {},
};

const mockShopMenus: any = {
  themeSettings: {},
};

// Selectors mirroring app 03's shop-store exports
export const useShopConfig = () => mockShopConfig;
export const useShopMenus = () => mockShopMenus;
export const useThemeSettings = (): any => mockShopMenus?.themeSettings;
export const useProductSettings = (): any =>
  mockShopMenus?.themeSettings?.productSettings;
export const useHeaderSettings = (): any =>
  mockShopMenus?.themeSettings?.headerSettings;
export const useFooterSettings = (): any =>
  mockShopMenus?.themeSettings?.footerSettings;
export const useCardSettings = (): any =>
  mockShopMenus?.themeSettings?.cardSettings;
export const useShopInitialized = () => true;
export const useShopError = (): string | null => null;
