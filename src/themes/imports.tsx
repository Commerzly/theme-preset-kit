// =============================================================================
// CENTRALIZED IMPORTS FOR THEME COMPONENTS
// =============================================================================
// This file consolidates all external dependencies used by theme components
// to maintain clean separation between themes and business logic

// React Imports
export { useState, useEffect, useRef, useCallback, useMemo, Suspense } from 'react';
export { default as React } from 'react';

// Local type imports used by inline container types below
import type { CategoryItem } from '../types/category';

// Local Image and Link Components (Next.js replacements)
export { default as Image } from '../components/Image';
export { default as Link } from '../components/Link';

// Utils & Constants
export { getS3ImageUrl, getPageRoute } from '../lib/utils';
export { placeholderImage } from '../lib/constant';
// Merchant-authored HTML is rendered on the SAME origin as checkout, so every
// dangerouslySetInnerHTML in a theme must be wrapped in sanitizeHtml. Mirrors
// app-03's barrel, where this resolves to the DOMPurify-backed implementation.
export { sanitizeHtml, sanitizeCss } from '../lib/security/sanitize';

// Product description sections (marked HTML inside longDescription) — mirrors
// app-03's barrel: data helpers + types only.
export { hasBlockMarkers, videoEmbedUrl, BLOCK_ICON_KEYS } from '../lib/product-blocks/core';
export { parseDescriptionBlocks } from '../lib/product-blocks/parse';
export type { Block as DescriptionBlock, BlockType as DescriptionBlockType, HighlightsData, StepsData, ComparisonData, FaqData, StoryData, InfoTableData, VideoData, GalleryData } from '../lib/product-blocks/core';
export { getImageArray } from '../lib/product-utils';

// Type Definitions
export type { HeaderProps, ShopData } from '../types/header';
export type { HeroSectionProps, HeroSettings, HeroSlideProps } from '../types/hero';
export type { ProductCardProps, ProductItem, ProductItemV2, ProductDetailsSkus } from '../types/product';
export type { BannerCardProps, ShowBannersSectionProps } from '../types/banner';
export type { AllCategoriesSectionProps, CategoryCardProps, CategoryItem } from '../types/category';
export type { CartItem, AddressItem, OrderItem as ApiOrderItem } from '../types/api-types';
export type { CheckoutFormData, OrderItem, DeliveryChargeItem, DeliveryChargeSettings } from '../types/order';
export { PaymentType } from '../types/order';
export type { PaymentGateway } from '../types/order';
export type { LoginFormData } from '../types/auth';
export type { RegisterFormData } from '../types/auth';
export type { BlogDetailProps, BlogItem, BlogSectionProps, BlogCardProps, BlogWidgetProps, NumberedPaginationProps } from '../types/blog';
export type { CarouselOptions } from '../types/carousel';
export type { ContentEditorWidgetProps } from '../types/content-editor-widget';
export type { FeaturedProductsProps } from '../types/product-slider';
export type { FilterProductsProps, SectionHeaderFilterProps, TabItem } from '../types/filter-products';
export type { FooterProps, MenuItem } from '../types/footer';
export type { WidgetSettings } from '../types/builder';
export type { ProductDescriptionSectionProps, ProductTopSectionProps, QuickViewSectionProps, SingleProductPageProps, ProductContentProps, ProductImageGalleryProps, SingleProductCardProps, SingleProductSectionProps } from '../types/single-prodduct';
export type { SearchPageProps, SearchParams, SearchResultItem } from '../types/search';
export type { SingleProductWidgetProps } from '../types/single-product-widget';
export type { TrendingProductsProps } from '../types/trending-products';
export type { UserDashboardProps, UserLayoutProps, UserNavItem, UserProfileProps, UpdateProfileRequest, ChangePasswordRequest } from '../types/user';
export type { VideoContainerProps } from '../types/video';
export type { PaddingWidgetProps } from '../types/padding-widget';
export type { FeaturedImageUrl, PopularProductsProps } from '../types/popular-product';

// Components
export { default as MainLogo } from '../components/main-logo';
export { default as PageLinks } from '../components/navigation/PageLinks';
export { default as MenuDropdown } from '../components/navigation/MenuDropdown';
export { default as MobileDrawer } from '../components/navigation/MobileDrawer';
export { default as UserDropdown } from '../components/navigation/UserDropdown';
export { default as LanguageSwitcher } from '../components/navigation/LanguageSwitcher';
export { default as Carousel } from '../components/embla-carousel';
export { default as AnimatedButton } from '../components/ui/AnimatedButton';
export { AddAddressForm } from '../components/forms/AddAddressForm';
export { default as ProductList } from '../components/product/product-list';
export { default as ProductRowSkeleton } from '../components/product/product-row-skeleton';
export { default as ProductRowSlider } from '../components/product/products-slider';

// Product hover-zoom. Part of the theme contract: the geometry/rAF engine is
// shared, the pane and lens chrome stay in the theme.
export { ProductZoomPane, ProductZoomLens } from '../components/product/product-zoom';
export type { ProductZoomApi } from '../hooks/useImageZoom';

// Hooks & Contexts
export { useProductData } from '../hooks/useProductData';
export { useFormatters } from '../contexts/locale-context';
export { useWindowSize } from '../hooks/useWindowSize';
export { useThemeColors, usePrimaryColors, useButtonColors } from '../hooks/useThemeColors';
// Product-card style contract — theme-wide (Appearance) + per-section (builder)
// colors for card bg/border, title, price, buttons and the discount tag.
export { useProductCardStyle, PRODUCT_CARD_STYLE_KEYS } from '../hooks/useProductCardStyle';
export type {
	ResolvedProductCardStyle,
	ProductCardStyleKey,
	ProductCardStyleSettings,
} from '../hooks/useProductCardStyle';

// Mock store selectors (kit-local; app 03 exports the real ones)
export { useProductSettings } from '../stores/shop-store';

// Mock Containers & Services for Theme Preview
// These are simplified implementations for theme development
// In production, these would be replaced with actual container components

// Mock ProductCardContainer
const ProductCardContainer = ({ productV1, productV2, type, settings, ...props }: any) => (
	<div className="bg-white rounded-lg shadow-soft border border-gray-200 hover:shadow-medium transition-all duration-200 p-4">
		<div className="aspect-square bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
		<div className="space-y-2">
			<div className="h-4 bg-gray-200 rounded animate-pulse"></div>
			<div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
			<div className="h-4 bg-primary-200 rounded w-1/2 animate-pulse"></div>
		</div>
	</div>
);

// Mock SectionHeaderFilterContainer
const SectionHeaderFilterContainer = ({ children, ...props }: any) => (
	<div className="mb-6">{children}</div>
);

// Mock ProductTopContainer
const ProductTopContainer = ({ children, ...props }: any) => (
	<div className="product-top-section">{children}</div>
);

// Mock ProductDescriptionContainer
const ProductDescriptionContainer = ({ children, ...props }: any) => (
	<div className="product-description-section">{children}</div>
);

// Mock ProductActionService (mirrors app 03's ProductActionService API surface)
const ProductActionService = {
	addToCart: () => console.log('Add to cart'),
	addToWishlist: () => console.log('Add to wishlist'),
	buyNow: () => console.log('Buy now'),
	product: {
		viewProduct: (slug: string) => {
			console.log('View product:', slug);
		},
		quickView: (productSlug: string) => {
			console.log('Quick view:', productSlug);
		},
		compareProduct: (productId: string) => {
			console.log('Compare product:', productId);
		},
		buyNow: (productId: string) => {
			console.log('Buy now:', productId);
		},
		addToCart: async (productId: string, quantity: number = 1) => {
			console.log('Add to cart:', { productId, quantity });
		},
		addToWishlist: async (productId: string) => {
			console.log('Add to wishlist:', productId);
		},
		shareProduct: (productUrl: string) => {
			console.log('Share product:', productUrl);
		},
	},
};

export { ProductCardContainer };
export { SectionHeaderFilterContainer };
export { ProductTopContainer };
export { ProductDescriptionContainer };
export { ProductActionService };

// Container Types (shapes mirror app 03's container-exported types exactly)

// From app 03 `@/containers/home/home-container`
export interface Banner {
  id: number;
  title: string;
  description?: string;
  image: string;
  link?: string;
  cta?: string;
}
export interface Product {
  id: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isOnSale?: boolean;
  discount?: number;
}
export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  productCount?: number;
}

// From app 03 `@/containers/category-page-container`
export interface CategoryPageProps {
  // Builder layout settings (grid columns, show/hide filters & sort, heading).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  layoutSettings?: any;
  // Category data
  category: CategoryItem | null;
  subcategories: CategoryItem[];

  // Products data
  products: any[];
  totalProducts: number;
  productsLoading: boolean;

  // Filter data
  brands: any[];
  attributes: any;

  // Loading states
  categoryLoading: boolean;

  // Error states
  error: string | null;

  // Actions
  onFilterChange: (filters: any) => void;
  onProductLoadMore: (page: number) => void;
  onBreadcrumbClick: (path: string) => void;

  // Filter state
  activeFilters: any;

  // Mobile filter drawer — shared so the toolbar's "Filters" trigger and the
  // filters drawer (separate decomposed atoms in different columns) control one
  // open state. Optional so the monolith theme page ignores it.
  mobileFiltersOpen?: boolean;
  setMobileFiltersOpen?: (open: boolean) => void;

  // Meta data for SEO
  metaData: {
    title: string;
    description: string;
    keywords: string;
    image: string;
  };
}

// From app 03 `@/containers/order-confirmation/order-confirmation-container`
export interface OrderConfirmationOrderItemDetails {
  id: number;
  productId: number;
  skuId: number;
  quantity: number;
  price: number;
  totalPrice: number;
  product: {
    name: string;
    slug: string;
    thumbnail: string;
  };
  sku: {
    sku: string;
    attributes: Array<{
      key: string;
      value: string;
    }>;
  };
}
export interface OrderConfirmationOrderItem {
  id?: number;
  orderNumber?: string;
  status?: string;
  totalAmount?: number;
  grandTotal?: number;
  paidAmount?: number;
  paid?: number;
  deliveryCharge?: number;
  shippingCharge?: number;
  discountAmount?: number;
  discount?: number;
  couponDiscount?: number;
  taxAmount?: number;

  // Flexible items structure
  items?: OrderConfirmationOrderItemDetails[];
  products?: any[]; // saas-frontend uses products array

  // Flexible customer/user structure
  customer?: {
    id?: number;
    name?: string;
    email?: string;
    phone?: string;
  };
  user?: {
    id?: number;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  };

  // Flexible address structure
  shippingAddress?: {
    id?: number;
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    street?: string;
  };
  shippingName?: string;
  shippingPhone?: string;
  shippingEmail?: string;
  shippingStreet?: string;
  shippingCountry?: string;

  billingAddress?: {
    id?: number;
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
  };

  paymentMethod?: string;
  paymentType?: string;
  paymentStatus?: string;
  deliveryStatus?: string;
  notes?: string;
  note?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  estimatedDelivery?: string;
  trackingNumber?: string;

  // Additional saas-frontend fields
  subtotal?: number;
  subTotal?: number;
  due?: number;
  offer?: any;
  [key: string]: any; // Allow any additional fields from API
}

// From app 03 `@/containers/pre-order/pre-order-container`
export interface PreOrderProduct {
  id: number;
  name: string;
  slug: string;
  description: string;
  images: string[];
  basePrice: number;
  estimatedPrice?: number;
  availableDate?: string;
  minQuantity: number;
  maxQuantity?: number;
  features: string[];
  specifications: Record<string, string>;
  isActive: boolean;
}
export interface PreOrderFormData {
  quantity: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  notes?: string;
  agreeToTerms: boolean;
}
export interface PreOrderFormErrors {
  quantity?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  agreeToTerms?: string;
}

// From app 03 `@/containers/request-order/request-order-container`
export interface RequestOrderFormData {
  productName: string;
  productImage?: File;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  message?: string;
  quantity: number;
  targetPrice?: number;
}
export interface RequestOrderFormErrors {
  productName?: string;
  productImage?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  address?: string;
  message?: string;
  quantity?: string;
  targetPrice?: string;
}

// From app 03 `@/containers/store-locator/store-locator-container`
export interface Store {
  id: number;
  name: string;
  slug: string;
  address: string;
  phone: string;
  email?: string;
  lat: number;
  lng: number;
  openTime?: string;
  closeTime?: string;
  openDays?: string[];
  images?: string[];
  description?: string;
}