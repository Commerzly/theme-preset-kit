// Forward declaration to avoid circular import
export interface TabItem {
	id?: string;
	name: string;
	logo?: string;
	products?: LogicalProductItemsType;
	link?: {
		url?: string;
		urlType?: string;
		hyperLinkText?: string;
	};
}

export type WidgetName =
	| "title"
	| "slider"
	| "populer-product"
	| "categories"
	| "product-row"
	| "single-product"
	| "brand-list"
	| "new-arrival"
	| "product-slider"
	| "todays-deal"
	| "best-selling"
	| "content-editor"
	| "product-row-limit"
	| "last-visited-products"
	| "infinite-product-row"
	| "small-wide-banner"
	| "banners"
	| "services"
	| "trending-products"
	| "filter-products"
	| "three-banner-products"
	| "random-size-banners"
	| "video-section"
	| "timeout"
	| "padding"
	| "grid"
	| "button"
	| "custom-page"
	| "header-widget"
	| "blogs";

export interface BuilderPage {
	_id: string;
	name: string;
	status: string;
	widgets: Widget[];
	shopId: number;
	sidebar: any[];
	topbar: any[];
	type: string;
	campaigns: any[];
	categories: any[];
	brands: any[];
	products: any[];
	is_published_one: boolean;
	is_deletable: boolean;
	active: boolean;
	createdAt: Date;
	updatedAt: Date;
	__v: number;
	is_front_page: boolean;
	screenMode: string;
}

export interface Widget {
	name: string;
	active: boolean;
	data: Data;
	id: string;
	wType: string;
	imageLimit?: number;
	featuredImage?: string;
	fetcturedImagePosition?: string;
	fetcturedImagelinkTarget?: string;
	fetchuredImageUrl?: string;
	fetcturedImagePosition?: any;
}

export interface Data {
	images?: Image[];
	settings?: WidgetSettings;
	content?: string;
	setting?: Setting;
	isSlider?: boolean;
	selectedCampaign?: null;
	productType?: UrlType;
	tabs: TabItem[];
}

export interface Image {
	image: string;
	link?: Link;
}

export interface Link {
	hyperLinkText: string;
	url: string;
	urlType: string;
}

export type UrlType =
	| "custom"
	| "category"
	| "brand"
	| "product"
	| "campaign"
	| "page";

export interface Setting {
	custom: Custom[];
	logical: LogicBuilder;
}

export interface LogicalProductItemsType {
	custom?: { id: number; slug: string }[];
	logical?: LogicBuilder;
}

export interface Custom {
	id: number;
	name: string;
	sku: string;
	thumbnail: string;
	slug: string;
	sbarcode?: null;
	stylecode?: null;
	hscode?: null;
	shortDescription?: null;
	categoryId?: number;
	brandId?: null;
	isLive?: boolean;
	showPrice?: boolean;
	isFeatured?: boolean;
	featuredOrder?: null;
	status?: Status;
	displayOnly?: boolean;
	createdAt?: Date;
	updatedAt?: Date;
	category?: Category;
	brand?: null;
	skus?: Skus[];
	breadcrumb?: Category[];
}

export interface LogicBuilder {
	isFeatured?: boolean;
	categoryOrder?: "random" | "asc" | "desc";
	brandOrder?: "random" | "asc" | "desc";
	limit?: number;
	categoryIds?: number[];
	brandIds?: number[];
}

export interface Category {
	id: number;
	name: string;
	slug: string;
	logo?: null;
}

export interface Skus {
	id: number;
	images: string;
	customSku: string;
	purchasePrice: number;
	price: number;
	discountedPrice: number;
	stockQuantity: number;
	status: Status;
	preOrder: boolean;
	preOrderPer: null;
	stockOut: boolean;
	attributes: Attribute[];
}

export interface Attribute {
	id: number;
	key: string;
	value: string;
}

export type Status = "active" | "inactive";

export interface WidgetSettings {
	autoplay: boolean;
	delay?: number;
	width?: number;
	height?: number;
	containerType?: string;
	gap?: number;
	isSlider?: boolean;
	addToCart?: boolean;
	fontColor?: string;
	hideReview?: boolean;
	hideBrand?: boolean;
	customCSS?: string;
	bgColor?: string;
	productLimit?: number;

	paddingTop?: number;
	paddingBottom?: number;
	paddingLeft?: number;
	paddingRight?: number;
	noContainer?: boolean;

	showDiscount?: boolean;
	discountType?: string;

	cardWidth?: number;
	cardHeight?: number;
	discountTagBGColor?: string;
	discountTagTextColor?: string;
	hidePrice?: boolean;
	buyNow?: boolean;
}

export interface WidgetComponentProps {
	widget: Widget;
	pageType?: string;
	className?: string;
	section?: boolean;
}