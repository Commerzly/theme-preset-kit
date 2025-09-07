// =============================================================================
// TYPES
// =============================================================================

import { ProductDetails, ProductDetailsSkus, ProductItem } from "./product";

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

// Single Product Page Props
export interface SingleProductPageProps {
	// Data
	product: ProductDetails;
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
}

// Product Top Section Props
export interface ProductTopSectionProps {
	// Data
	product: ProductDetails;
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
	showZoom: boolean;
	showVariationError: boolean;
	containerHeight: number;
	hoverPos: { x: number; y: number };
	invalidOptions: number[][];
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

	// State
	descriptionLoading: boolean;
	reviewsLoading: boolean;
	relatedLoading: boolean;
	showReviewForm: boolean;

	// Styling
	sectionClasses: string;

	// Actions
	onTabClick: (index: number) => void;
	onCreateReview: (data: any) => void;
	onLoadMoreReviews: () => void;
	onCloseReviewForm: () => void;
}