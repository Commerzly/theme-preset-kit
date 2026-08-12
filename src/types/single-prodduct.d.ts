// =============================================================================
// TYPES
// =============================================================================

export interface ProductType {
	id: string;
	name: string;
	slug?: string;
	thumbnail: string;
	unit_price?: number;
	discountendPrice?: number;
	rating?: number;
	stock_quantity?: number;
	brand?: {
		name?: string;
		logo?: string;
	};
	category?: {
		name?: string;
	};
}

export interface ProcessedProduct extends ProductType {
	images: string[];
	formattedName: string;
	finalPrice: number;
	originalPrice: number;
	hasDiscount: boolean;
}

export interface ProductImageGalleryProps {
	images: string[];
	productName: string;
	selectedImageIndex: number;
	onImageSelect: (index: number) => void;
}

export interface ProductContentProps {
	product: ProcessedProduct;
	onAddToCart: (product: ProcessedProduct) => void;
	onQuickView: (product: ProcessedProduct) => void;
}

export interface SingleProductCardProps {
	product: ProcessedProduct;
	selectedImageIndex: number;
	onImageSelect: (index: number) => void;
	onProductClick: (product: ProcessedProduct) => void;
	onAddToCart: (product: ProcessedProduct) => void;
	onQuickView: (product: ProcessedProduct) => void;
}

export interface SingleProductSectionProps {
	// Data
	products: ProcessedProduct[];
	currentSlide: number;
	selectedImageIndex: number;

	// Layout
	sectionClasses: string;

	// Carousel options
	carouselOptions: any;
	windowWidth: number;

	// Actions
	onSlideChange: (index: number) => void;
	onImageSelect: (index: number) => void;
	onProductClick: (product: ProcessedProduct) => void;
	onAddToCart: (product: ProcessedProduct) => void;
	onQuickView: (product: ProcessedProduct) => void;
}

// Single Product Page Types
import { ProductDetails, ProductDetailsSkus, ProductItemV2 } from "./product";
import type { ProductZoomApi } from "../hooks/useImageZoom";

// Single Product Page Props
// Merchant-authored product-page options (from the product.main section).
export interface ProductPageSettings {
	galleryPosition?: "left" | "right";
	showShare?: boolean;
	showReviews?: boolean;
	showStock?: boolean;
	showWishlist?: boolean;
	descriptionLayout?: "tabs" | "stacked";
	// Gallery
	zoomEffect?: "on" | "off";
	// Buttons (add-to-cart / buy-now)
	addToCartLabel?: string;
	buyNowLabel?: string;
	addToCartColor?: string;
	buyNowColor?: string;
	showBuyNow?: boolean;
}

export interface SingleProductPageProps {
	// Data
	product: ProductDetails;
	productSettings?: ProductPageSettings;
	selectedSku?: ProductDetailsSkus;
	quantity: number;
	selectedAttributes: string[];
	prices: {
		price: number;
		previousPrice: number;
	};
	isOutOfStock: boolean;
	isPreOrder: boolean;

	// State
	isLoading: boolean;
	cartLoading: boolean;
	error?: any;
	cartAnimation?: boolean;
	isAddingToCart?: boolean;

	// Styling
	sectionClasses: string;

	// Actions
	onAddToCart: (
		sku: ProductDetailsSkus,
		quantity: number,
		extraData: any
	) => void;
	onBuyNow: (
		sku: ProductDetailsSkus,
		quantity: number,
		extraData: any
	) => void;
	onAttributeSelect: (index: number, value: string) => void;
	onQuantityChange: (quantity: number) => void;
	onImageClick: (index: number) => void;
	onShare: () => void;
	onNotifyMe: (data: {
		name?: string;
		phone?: string;
		email?: string;
	}) => void;

	// shop
	themeSlug?: string;
}

// Product Top Section Props
export interface ProductTopSectionProps {
	// Data
	product: ProductDetails;
	productSettings?: ProductPageSettings;
	selectedSku?: ProductDetailsSkus;
	quantity: number;
	selectedAttributes: string[];
	attributes: any[];
	images: string[];
	activeImage: string;
	activeImageIndex: number;
	breadcrumb: Array<{ name: string; link: string }>;
	prices: {
		price: number;
		previousPrice: number;
	};

	// State
	isOutOfStock: boolean;
	isPreOrder: boolean;
	cartLoading: boolean;
	cartAnimation?: boolean;
	isAddingToCart?: boolean;
	showZoom: boolean;
	showVariationError: boolean;
	containerHeight: number;
	hoverPos: { x: number; y: number };
	/** Shared hover-zoom engine. `showZoom`/`hoverPos`/`containerHeight` above
	 *  are the legacy projections of it and are kept for any consumer that has
	 *  not moved to <ProductZoomPane/> yet. */
	zoom: ProductZoomApi;
	invalidOptions: string[][];
	existsInCart: boolean;
	attributeSelectMessage: string;

	// Styling
	sectionClasses: string;

	// Refs
	containerRef: React.RefObject<HTMLDivElement>;

	// Actions
	onAddToCart: () => void;
	onBuyNow: () => void;
	onAttributeSelect: (index: number, value: string) => void;
	onQuantityChange: (quantity: number) => void;
	onImageSelect: (index: number) => void;
	onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
	onMouseEnter: () => void;
	onMouseLeave: () => void;
	onShare: () => void;
	onNotifyMe: (data: {
		name?: string;
		phone?: string;
		email?: string;
	}) => void;
	onAddToWishlist?: () => void;

	// Wishlist state
	isInWishlist?: boolean;
	isAddingToWishlist?: boolean;

	// shop
	themeSlug?: string;
}

// Quick View Section Props (Simplified for Modal)
export interface QuickViewSectionProps {
	// Data
	product: ProductDetails;
	selectedSku?: ProductDetailsSkus;
	quantity: number;
	selectedAttributes: string[];
	attributes: any[];
	images: string[];
	activeImage: string;
	activeImageIndex: number;
	prices: {
		price: number;
		previousPrice: number;
	};

	// State
	isOutOfStock: boolean;
	isPreOrder: boolean;
	cartLoading: boolean;
	showVariationError: boolean;
	invalidOptions: string[][];
	attributeSelectMessage: string;

	// Styling
	sectionClasses: string;

	// Actions
	onAddToCart: () => void;
	onBuyNow: () => void;
	onAttributeSelect: (index: number, value: string) => void;
	onQuantityChange: (quantity: number) => void;
	onImageSelect: (index: number) => void;
	onShare: () => void;
	onNotifyMe: (data: {
		name?: string;
		phone?: string;
		email?: string;
	}) => void;

	// shop
	themeSlug?: string;

	// Variant for different display sizes
	variant?: "default" | "xs";
}

// Product Description Section Props
export interface ProductDescriptionSectionProps {
	// Data
	product: ProductDetails;
	tabs: Array<{
		id: string;
		label: string;
		content: () => React.JSX.Element;
	}>;
	activeTab: number;
	relatedProducts: ProductItem[];
	similarProducts: ProductItemV2[];

	// Description data
	longDescription?: string | null;

	// Review data
	reviews?: any[] | null;
	totalReviews?: number;
	reviewPage?: number;
	hideReview?: boolean;

	// State
	descriptionLoading: boolean;
	reviewsLoading: boolean;
	relatedLoading: boolean;
	similarLoading: boolean;
	showReviewForm: boolean;

	// Styling
	sectionClasses: string;

	// Actions
	onTabClick: (index: number) => void;
	onCreateReview: (data: any) => void;
	onLoadMoreReviews: () => void;
	onCloseReviewForm: () => void;
	onShowReviewForm?: () => void;
	onProductClick?: (product: ProductItem) => void;

	// shop
	themeSlug?: string;
}
