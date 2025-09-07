// =============================================================================
// CENTRALIZED IMPORTS FOR THEME COMPONENTS
// =============================================================================
// This file consolidates all external dependencies used by theme components
// to maintain clean separation between themes and business logic

// React Imports
export { useState, useEffect, useRef, useCallback, useMemo, Suspense } from 'react';
export { default as React } from 'react';

// Local Image and Link Components (Next.js replacements)
export { default as Image } from '../components/Image';
export { default as Link } from '../components/Link';

// Utils & Constants
export { getS3ImageUrl, getPageRoute } from '../lib/utils';
export { placeholderImage } from '../lib/constant';
export { getImageArray } from '../lib/product-utils';

// Type Definitions
export type { HeaderProps, ShopData } from '../types/header';
export type { HeroSectionProps, HeroSettings, HeroSlideProps } from '../types/hero';
export type { ProductCardProps, ProductItem, ProductItemV2, ProductDetailsSkus } from '../types/product';
export type { BannerCardProps, ShowBannersSectionProps } from '../types/banner';
export type { AllCategoriesSectionProps, CategoryCardProps, CategoryItem, CategoryPageProps } from '../types/category';
export type { CartItem, AddressItem, OrderItem as ApiOrderItem } from '../types/api-types';
export type { PaymentGateway, CheckoutFormData, OrderItem, PaymentTypeValue } from '../types/order';
export { PaymentType } from '../types/order';
export type { LoginFormData } from '../types/auth';
export type { RegisterFormData } from '../types/auth';
export type { BlogDetailProps, BlogItem, BlogSectionProps, BlogCardProps, BlogWidgetProps, NumberedPaginationProps } from '../types/blog';
export type { CarouselOptions } from '../types/carousel';
export type { ContentEditorWidgetProps } from '../types/content-editor-widget';
export type { FeaturedProductsProps } from '../types/product-slider';
export type { FilterProductsProps, SectionHeaderFilterProps } from '../types/filter-products';
export type { TabItem } from '../types/builder';
export type { FooterProps, MenuItem } from '../types/footer';
export type { WidgetSettings } from '../types/builder';
export type { ProductDescriptionSectionProps, ProductTopSectionProps, SingleProductPageProps, ProductContentProps, ProductImageGalleryProps, SingleProductCardProps, SingleProductSectionProps } from '../types/single-prodduct';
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

// Hooks & Contexts
export { useProductData } from '../hooks/useProductData';
export { useFormatters } from '../contexts/locale-context';
export { useWindowSize } from '../hooks/useWindowSize';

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

// Mock ProductActionService
const ProductActionService = {
	addToCart: () => console.log('Add to cart'),
	addToWishlist: () => console.log('Add to wishlist'),
	buyNow: () => console.log('Buy now'),
	product: {
		id: 1,
		name: 'Sample Product',
		slug: 'sample-product',
		thumbnail: 'https://via.placeholder.com/300x300',
		price: 99.99,
		originalPrice: 129.99,
		discount: 30,
		rating: 4.5,
		reviewCount: 128,
		isNew: false,
		isOnSale: true
	} as Product, // Mock product property with sample data
};

export { ProductCardContainer };
export { SectionHeaderFilterContainer };
export { ProductTopContainer };
export { ProductDescriptionContainer };
export { ProductActionService };

// Container Types (simplified for theme preview)
export type Banner = { id: number; title: string; image: string; description?: string; cta?: string; };
export type Product = { 
  id: number; 
  name: string; 
  slug: string; 
  thumbnail: string; 
  image?: string;
  price?: number;
  originalPrice?: number;
  discount?: number;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isOnSale?: boolean;
  viewProduct?: () => void;
};
export type Category = { id: number; name: string; slug: string; image?: string; productCount?: number; };
export type OrderConfirmationOrderItem = { 
  id: number; 
  name: string; 
  quantity: number; 
  price: number; 
  orderNumber?: string;
  createdAt?: string;
  status?: string;
  paymentStatus?: string;
  totalAmount?: number;
  shippingAddress?: any;
  billingAddress?: any;
  paymentMethod?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  items?: Array<{
    id: number;
    name: string;
    quantity: number;
    price: number;
    image?: string;
    attributes?: Array<{
      name: string;
      value: string;
    }>;
  }>;
  deliveryCharge?: number;
  discountAmount?: number;
  taxAmount?: number;
  subtotal?: number;
  paidAmount?: number;
  notes?: string;
};
export type PreOrderProduct = Product & { 
  preOrderPrice?: number; 
  images?: string[];
  availableDate?: string;
  estimatedPrice?: number;
  basePrice?: number;
  description?: string;
  features?: string[];
  specifications?: Array<{ key: string; value: string; }>;
  minQuantity?: number;
  maxQuantity?: number;
  isActive?: boolean;
};
export type PreOrderFormData = { 
  name: string; 
  phone: string; 
  email: string; 
  quantity?: number;
  customerName?: string;
  address?: string;
  notes?: string;
  agreeToTerms?: boolean;
};
export type PreOrderFormErrors = Partial<PreOrderFormData>;
export type RequestOrderFormData = { 
  productName: string; 
  quantity: number; 
  notes?: string; 
  phone?: string;
  address?: string;
  message?: string;
  targetPrice?: number;
  customerName?: string;
  email?: string;
  productImage?: string;
};
export type RequestOrderFormErrors = Partial<RequestOrderFormData>;
export type Store = { 
  id: number; 
  name: string; 
  address: string; 
  phone: string; 
  email?: string;
  openTime?: string;
  images?: string[];
  lat?: number;
  lng?: number;
  description?: string;
};