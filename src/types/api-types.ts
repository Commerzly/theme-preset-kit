// =============================================================================
// API TYPES - Complete type definitions for all API responses and requests
// =============================================================================

// Common Types
export interface PaginationParams {
	currentPage?: number;
	perPage?: number;
	search?: string;
	[key: string]: string | number | boolean;
}

export interface ApiListResponse<T> {
	data: T[];
	totalResult: number;
	currentPage: number;
	perPage: number;
	totalPages: number;
}

// =============================================================================
// ABANDONED CART TYPES
// =============================================================================

export interface AbandonedCartData {
	cartItems: Array<{
		skuId: number;
		quantity: number;
		price: number;
	}>;
	totalAmount: number;
	customerEmail?: string;
	customerPhone?: string;
}

export interface AbandonedCartResponse {
	id: number;
	data: AbandonedCartData;
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

// =============================================================================
// ADDRESS TYPES
// =============================================================================

export interface AddressRequestBody {
	name: string;
	phone: string;
	email?: string;
	address: string;
	countryId: number;
	cityId: number;
	thanaId?: number;
	areaId?: number;
	postalCode?: string;
	isDefault?: boolean;
}

export interface AddressItem {
	id: number;
	name: string;
	phone: string;
	email?: string;
	address: string;
	countryId: number;
	cityId: number;
	thanaId?: number;
	areaId?: number;
	postalCode?: string;
	isDefault: boolean;
	country?: AreaItem;
	city?: AreaItem;
	thana?: AreaItem;
	area?: AreaItem;
	createdAt: Date;
	updatedAt: Date;
}

export interface AddressListResponse extends ApiListResponse<AddressItem> {}

export interface AreaItem {
	id: number;
	name: string;
	slug: string;
	parentId?: number;
	isActive: boolean;
}

export interface AreaListResponse {
	data: AreaItem[];
}

// =============================================================================
// AUTHENTICATION TYPES
// =============================================================================

export interface LoginRequest {
	phone: string;
	password: string;
}

export interface RegesterRequest {
	name: string;
	phone: string;
	email?: string;
	password: string;
	confirmPassword: string;
}

export interface SendOtpRequest {
	phone: string;
}

export interface OtpLoginRequest {
	phone: string;
	otp: string;
}

export interface ResetPasswordRequest {
	phone: string;
	otp: string;
	password: string;
	confirmPassword: string;
}

export interface AuthResponse {
	success: boolean;
	message: string;
	token: string;
	user: User;
}

export interface SendOtpResponse {
	success: boolean;
	message: string;
	otpSent: boolean;
}

export interface User {
	id: number;
	name: string;
	email?: string;
	phone: string;
	avatar?: string;
	isEmailVerified: boolean;
	isPhoneVerified: boolean;
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

// =============================================================================
// BLOG TYPES
// =============================================================================

export interface BlogItem {
	id: number;
	title: string;
	slug: string;
	excerpt: string;
	content: string;
	featuredImage: string;
	author: string;
	status: string;
	publishedAt: Date;
	createdAt: Date;
	updatedAt: Date;
	categories: BlogCategory[];
	tags: BlogTag[];
}

export interface BlogCategory {
	id: number;
	name: string;
	slug: string;
}

export interface BlogTag {
	id: number;
	name: string;
	slug: string;
}

export interface BlogListResponse extends ApiListResponse<BlogItem> {}

// =============================================================================
// BRAND TYPES
// =============================================================================

export interface BrandItem {
	id: number;
	name: string;
	slug: string;
	logo: string;
	description?: string;
	isActive: boolean;
	isFeatured: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export interface BrandResponse extends ApiListResponse<BrandItem> {}

// =============================================================================
// BUILDER TYPES
// =============================================================================

export interface BuilderPage {
	id: string;
	name: string;
	slug: string;
	content: any;
	settings: any;
	seo: {
		title?: string;
		description?: string;
		keywords?: string;
	};
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

export type BucketRoute =
	| "hero"
	| "banner"
	| "category"
	| "product"
	| "blog"
	| "page"
	| "footer"
	| "header";

// =============================================================================
// CAMPAIGN TYPES
// =============================================================================

export interface CampaignItem {
	id: number;
	name: string;
	slug: string;
	description: string;
	banner: string;
	startDate: Date;
	endDate: Date;
	discountType: "percentage" | "fixed";
	discountValue: number;
	isActive: boolean;
	createdAt: Date;
	updatedAt: Date;
}

// =============================================================================
// CART TYPES
// =============================================================================

export interface AddToCartRequest {
	skuId: number;
	quantity: number;
	price?: number;
	productId?: number;
	productName?: string;
}

export interface UpdateCartItemRequest {
	id: number;
	quantity: number;
	status?: any;
}

export interface CartItem {
	id: number;
	skuId: number;
	quantity: number;
	price: number;
	totalPrice: number;
	status: string;
	product: {
		id: number;
		name: string;
		slug: string;
		thumbnail: string;
	};
	sku: {
		id: number;
		sku: string;
		price: number;
		discountedPrice: number;
		stockQuantity: number;
		attributes: Array<{
			key: string;
			value: string;
		}>;
	};
	createdAt: Date;
	updatedAt: Date;
}

// =============================================================================
// CATEGORY TYPES
// =============================================================================

export interface CategoryItem {
	id: number;
	name: string;
	slug: string;
	description?: string;
	image?: string;
	parentId?: number;
	level: number;
	isActive: boolean;
	isFeatured: boolean;
	sortOrder: number;
	children?: CategoryItem[];
	parent?: CategoryItem;
	createdAt: Date;
	updatedAt: Date;
}

export interface CategoryListResponse extends ApiListResponse<CategoryItem> {}

export interface FilterGetDataType {
	attributes: Array<{
		name: string;
		options: Array<{
			value: string;
			count: number;
		}>;
	}>;
	priceRange: {
		min: number;
		max: number;
	};
	brands: Array<{
		id: number;
		name: string;
		count: number;
	}>;
}

// =============================================================================
// FORM TYPES
// =============================================================================

export interface CustomFormSubmission {
	formId: string;
	userId?: number;
	data: Record<string, any>;
}

// =============================================================================
// OFFER TYPES
// =============================================================================

export interface GiftItem {
	id: number;
	name: string;
	description: string;
	image: string;
	value: number;
	isActive: boolean;
	createdAt: Date;
	updatedAt: Date;
}

export interface ApplyOfferResponse {
	success: boolean;
	message: string;
	discount: {
		type: "percentage" | "fixed" | "gift";
		value: number;
		amount: number;
		description: string;
	};
	gifts?: GiftItem[];
}

// =============================================================================
// ORDER TYPES
// =============================================================================

export interface OrderItemResponse {
	id: number;
	orderNumber: string;
	status: string;
	totalAmount: number;
	paidAmount: number;
	deliveryCharge: number;
	discountAmount: number;
	taxAmount: number;
	items: OrderItemDetails[];
	customer: User;
	shippingAddress: AddressItem;
	billingAddress?: AddressItem;
	paymentMethod: string;
	paymentStatus: string;
	deliveryStatus: string;
	notes?: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface OrderItemDetails {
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

export interface OrderListResponse extends ApiListResponse<OrderItemResponse> {}

export interface OrderItem extends OrderItemResponse {}

export interface DeliveryChargeItem {
	id: number;
	name: string;
	charge: number;
	minOrder?: number;
	maxOrder?: number;
	isActive: boolean;
}

export interface InitPaymentPost {
	orderId: number;
	paymentGateway: string;
	amount: number;
	currency: string;
	returnUrl: string;
	cancelUrl: string;
}

export interface PaymentInitResponse {
	success: boolean;
	message: string;
	paymentUrl: string;
	transactionId: string;
	gateway: string;
}

export interface PaymentGateway {
	id: number;
	name: string;
	slug: string;
	logo: string;
	isActive: boolean;
	supportedCurrencies: string[];
	processingFee: number;
	minAmount?: number;
	maxAmount?: number;
}

// =============================================================================
// PAGE TYPES
// =============================================================================

export interface StoreItem {
	id: number;
	name: string;
	slug: string;
	address: string;
	phone: string;
	email: string;
	coordinates?: {
		lat: number;
		lng: number;
	};
	workingHours: string;
	isActive: boolean;
}

export interface PageRouteSlugs {
	products: string[];
	categories: string[];
	brands: string[];
	pages: string[];
	blogs: string[];
}
