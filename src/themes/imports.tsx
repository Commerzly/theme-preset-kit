// =============================================================================
// CENTRALIZED IMPORTS FOR THEME COMPONENTS
// =============================================================================
// This file consolidates all external dependencies used by theme components
// to maintain clean separation between themes and business logic

// React Imports
export { useState, useEffect, useRef, useCallback, useMemo, Suspense } from 'react';
export { default as React } from 'react';

// Next.js Imports  
export { default as Image } from 'next/image';
export { default as Link } from 'next/link';

// Utils & Constants
export { getS3ImageUrl, getPageRoute } from '@/lib/utils';
export { placeholderImage } from '@/lib/constant';
export { getImageArray } from '@/lib/product-utils';

// Type Definitions
export type { HeaderProps, ShopData } from '@/types/header';
export type { HeroSectionProps, HeroSettings, HeroSlideProps } from '@/types/hero';
export type { ProductCardProps, ProductItem, ProductItemV2, ProductDetailsSkus } from '@/types/product';
export type { BannerCardProps, ShowBannersSectionProps } from '@/types/banner';
export type { AllCategoriesSectionProps, CategoryCardProps, CategoryItem } from '@/types/category';
export type { CartItem, AddressItem, OrderItem as ApiOrderItem } from '@/types/api-types';
export type { PaymentType, PaymentGateway, CheckoutFormData, OrderItem } from '@/types/order';
export type { LoginFormData } from '@/containers/auth/LoginContainer';
export type { RegisterFormData } from '@/containers/auth/RegisterContainer';
export type { BlogDetailProps, BlogItem, BlogSectionProps, BlogCardProps, BlogWidgetProps, NumberedPaginationProps } from '@/types/blog';
export type { CategoryPageProps } from '@/containers/category-page-container';
export type { CarouselOptions } from '@/types/carousel';
export type { ContentEditorWidgetProps } from '@/types/content-editor-widget';
export type { FeaturedProductsProps } from '@/types/product-slider';
export type { FilterProductsProps, SectionHeaderFilterProps, TabItem } from '@/types/filter-products';
export type { FooterProps, MenuItem } from '@/types/footer';
export type { WidgetSettings } from '@/types/builder';
export type { ProductDescriptionSectionProps, ProductTopSectionProps, SingleProductPageProps, ProductContentProps, ProductImageGalleryProps, SingleProductCardProps, SingleProductSectionProps } from '@/types/single-prodduct';
export type { SearchPageProps, SearchParams, SearchResultItem } from '@/types/search';
export type { SingleProductWidgetProps } from '@/types/single-product-widget';
export type { TrendingProductsProps } from '@/types/trending-products';
export type { UserDashboardProps, UserLayoutProps, UserNavItem, UserProfileProps, UpdateProfileRequest, ChangePasswordRequest } from '@/types/user';
export type { VideoContainerProps } from '@/types/video';
export type { PaddingWidgetProps } from '@/types/padding-widget';
export type { FeaturedImageUrl, PopularProductsProps } from '@/types/popular-product';

// Components
export { default as MainLogo } from '@/components/main-logo';
export { default as PageLinks } from '@/components/navigation/PageLinks';
export { default as MenuDropdown } from '@/components/navigation/MenuDropdown';
export { default as MobileDrawer } from '@/components/navigation/MobileDrawer';
export { default as UserDropdown } from '@/components/navigation/UserDropdown';
export { default as LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
export { default as Carousel } from '@/components/embla-carousel';
export { default as AnimatedButton } from '@/components/ui/AnimatedButton';
export { AddAddressForm } from '@/components/forms/add-address-form';
export { default as ProductList } from '@/components/product/product-list';
export { default as ProductRowSkeleton } from '@/components/product/product-row-skeleton';
export { default as ProductRowSlider } from '@/components/product/products-slider';

// Hooks & Contexts
export { useProductData } from '@/hooks/useProductData';
export { useFormatters } from '@/contexts/locale-context';
export { useWindowSize } from '@/hooks/useWindowSize';

// Containers
export { default as ProductCardContainer } from '@/containers/product-card-container';
export { default as SectionHeaderFilterContainer } from '@/containers/section-header-filter-container';
export { default as ProductTopContainer } from '@/containers/product-top-container';
export { default as ProductDescriptionContainer } from '@/containers/product-description-container';

// Services
export { default as ProductActionService } from '@/services/ProductActionService';

// Container Types from specific containers
export type { Banner, Product, Category } from '@/containers/home/home-container';
export type { OrderItem as OrderConfirmationOrderItem } from '@/containers/order-confirmation/order-confirmation-container';
export type { PreOrderProduct, PreOrderFormData, PreOrderFormErrors } from '@/containers/pre-order/pre-order-container';
export type { RequestOrderFormData, RequestOrderFormErrors } from '@/containers/request-order/request-order-container';
export type { Store } from '@/containers/store-locator/store-locator-container';