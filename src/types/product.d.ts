// =============================================================================
// TYPES
// =============================================================================

import { WidgetSettings } from "./builder";

export interface ProductItemReview {
	avgRating?: number;
	totalReview?: number;
}

export interface ProductDetailsCategory {
	id: number;
	logo: null | string;
	slug: string;
	name: string;
}

export interface ProductDetailsAttribute {
	id: number;
	skuId: number;
	key: string;
	value: string;
	image?: string;
	code?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface ProductDetailsSkus {
	id: number;
	productId: number;
	images: string | string[];
	sku: string;
	customSku: string;
	barcode: null;
	sbarcode: null;
	stylecode: null;
	vat: number;
	purchasePrice: null;
	price: number;
	discountedPrice: number;
	stockQuantity: number;
	status: string;
	createdAt: Date;
	updatedAt: Date;
	deletedAt: null;
	attributes: ProductDetailsAttribute[];
	preOrder?: boolean;
	preOrderPer?: number;
	stockOut?: boolean;
}

export interface ProductItem {
	id: number;
	sbarcode: null;
	stylecode: null;
	hscode: null;
	name: string;
	slug: string;
	sku: null;
	thumbnail: string;
	shortDescription: string;
	vat: number;
	categoryId: number;
	brandId: number;
	isLive: boolean;
	warrantyType: null;
	warranty: string;
	warrantyPolicy: null | string;
	createdAt: Date;
	updatedAt: Date;
	category: ProductDetailsCategory;
	brand: ProductDetailsCategory;
	skus: ProductDetailsSkus[];
	isOnline?: boolean;
	videoUrl?: string;
	review?: ProductItemReview;
}

export interface ProductItemV2 {
	name: string;
	slug: string;
	thumbnail: string;
	category_id: number;
	category_name: string;
	brand_id: number;
	brand_logo: string;
	brand_name: string;
	p_id: number;
	price: number;
	discounted_price: number;
	stockQuantity: number | string;
	isOnline?: boolean;
	review?: ProductItemReview;
	high_price?: number;
	high_discounted_price?: number;
}

export interface SelectedAttribute {
	name: string;
	value: string;
}

// Normalized Product Type for presentation component
export interface NormalizedProduct {
	id: string;
	name: string;
	slug: string;
	thumbnail: string;
	brandLogo?: string;
	brandName?: string;
	review?: ProductItemReview;
	categoryName?: string;
}

// Additional API Response Types
export interface ProductDetails {
	id: number;
	name: string;
	slug: string;
	thumbnail: string;
	longDescription?: string;
	shortDescription: string;
	category: ProductDetailsCategory;
	categories?: ProductDetailsCategory[];
	brand: ProductDetailsCategory;
	skus: ProductDetailsSkus[];
	review?: ProductItemReview;
	isOnline?: boolean;
	videoUrl?: string;
	vat: number;
	warrantyType: null | string;
	warranty: string;
	warrantyPolicy: null | string;
	createdAt: Date;
	updatedAt: Date;
	displayOnly?: boolean;
	specifications?: Array<{
		key: string;
		value: string;
	}>;
	advancePayment?: boolean;
	advancePaymentAmount?: number;
}

export interface ProductListResponse<T = ProductItemV2> {
	data: T[];
	totalResult: number;
	currentPage: number;
	perPage: number;
	totalPages: number;
}

export interface FacebookFeedItem {
	id: string;
	title: string;
	description: string;
	availability: string;
	condition: string;
	price: string;
	link: string;
	image_link: string;
	brand: string;
	google_product_category: string;
	fb_product_category: string;
	quantity_to_sell_on_facebook: number;
	sale_price?: string;
	sale_price_effective_date?: string;
}

// Raw API response types from fb-catalog endpoints
export interface FacebookFeedItemRaw {
	id: number;
	images: null | string;
	sku: string;
	customSku: string;
	price: number;
	discountedPrice: number;
	stockQuantity: number;
	product: FBProduct;
}

export interface FBProduct {
	id: number;
	name: string;
	slug: string;
	thumbnail?: string;
	shortDescription: null | string;
	longDescription: null | string;
	brand: FBBrand;
	category: FBBrand;
}

export interface FBBrand {
	id: number;
	slug: string;
	name: string;
}

export interface ProductReview {
	id: number;
	productId: number;
	userId: number;
	rating: number;
	comment: string;
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface ProductReviewResponse {
	data: ProductReview[];
	totalResult: number;
	currentPage: number;
	perPage: number;
	totalPages: number;
}

export interface NotifyMeRequest {
	name?: string;
	phone?: string;
	email?: string;
	productSkuId: number;
}

export interface RelatedProductsRequest {
	product_ids: number[];
	isCategoryFilter: boolean;
}

export interface RelatedProductsResponse<T = ProductItem> {
	data: T[];
	totalResult: number;
}

export interface SortedAttributeOption {
	name: string;
	options: string[];
}

export interface ProductFilterParams {
	currentPage?: number;
	perPage?: number;
	filter?: string;
	query?: Record<string, any>;
	withoutPrefix?: boolean;
}

export interface ProductSearchParams extends ProductFilterParams {
	// Extends filter params with search-specific properties
}

export interface ElasticSearchParams extends ProductFilterParams {
	// Extends filter params with elastic search-specific properties
}

export interface ProductCardProps {
	// Data
	product: NormalizedProduct;
	type: "xl" | "2lg" | "lg" | "md" | "sm" | "xs" | "full";
	cart?: boolean;
	wishlist?: boolean;
	quantity?: number;
	selectedAttributes?: SelectedAttribute[];
	isOnCart?: boolean;
	outOfStock?: boolean;
	isHighQuantity?: boolean;
	exededQuantity?: number;
	availableQuantity?: number;
	settings?: WidgetSettings;

	// Computed state
	isOutOfStock: boolean;
	discountText: string | JSX.Element;
	productUrl: string;
	prices: {
		price: number;
		previousPrice: number;
		highPrice?: number;
		highDiscountedPrice?: number;
	};
	cartAnimation?: boolean;
	isAddingToCart?: boolean;
	isInWishlist?: boolean;
	isAddingToWishlist?: boolean;

	// Actions
	onProductClick: () => void;
	onAddToCart: () => void;
	onBuyNow: () => void;
	onQuickView?: () => void;
	/** The card's primary button. The platform container resolves
	 *  `settings.cardAction` (quick view / product page / direct add, with the
	 *  variant fallback) so no theme reimplements it. Falls back to
	 *  onAddToCart when absent. */
	onCardAction?: () => void;
	onAddToWishlist: () => void;
	onRemoveFromWishlist: () => void;
	onQuantityChange: (quantity: number) => void;
	onRemove?: () => void;
	onClose?: () => void;

	// shop
	themeSlug?: string;
}
