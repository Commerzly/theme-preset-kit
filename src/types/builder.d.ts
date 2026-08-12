import { TabItem } from "./filter-products";
import { CategoryItem } from "./category";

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
	| "blogs"
	| "welcome-popup";

export interface BuilderPageSettings {
	quickNavigation?: string;
	bgColor?: string;
	bgImage?: string;
	fontColor?: string;
	metaTitle?: string;
	metaImage?: string;
	metaDescription?: string;
	metaKeyword?: string;
	'buy-now-text'?: string;
	'main-logo'?: { image: string };
	title?: string;
	subtitle?: string;
	footerText?: string;
	// ── Page settings authored in the dashboard builder (app 11) ──
	canonical?: string;
	layoutWidth?: 'boxed' | 'full';
	maxWidth?: number;
	paddingTop?: number;
	paddingBottom?: number;
	/** undefined = shown (default). */
	showHeader?: boolean;
	showFooter?: boolean;
	/** Per-page custom header/footer slug; empty = shop default. */
	headerSlug?: string;
	footerSlug?: string;
	customCSS?: string;
}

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
	settings?: BuilderPageSettings;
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
	category?: CategoryItem[];
}

// Product source configuration for TrendingProducts
export interface ProductSourceConfig {
	custom?: Custom[] | string[];
	logical?: LogicBuilder | string;
	title?: string;
}

// Featured image configuration for TrendingProducts
export interface FeaturedImageConfig {
	image: string;
	link?: {
		url: string;
		urlType: string;
	};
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
	videoSrc?: string;

	// Three-banner-products banner images
	rightImages?: {
		rightImageOne?: { image: string; link?: Link };
		rightImageTwo?: { image: string; link?: Link };
	};

	// TrendingProducts dual-source properties
	leftProducts?: ProductSourceConfig;
	mainProducts?: ProductSourceConfig;
	featuredImage?: FeaturedImageConfig;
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
	/** What the card's primary button does. Absent = "quick-view" (the
	 *  behaviour every saved widget has today) — the platform container
	 *  resolves it, including the variant fallback, and hands the theme a
	 *  single `onCardAction`. */
	cardAction?: "quick-view" | "details" | "add-to-cart";
	fontColor?: string;
	hideReview?: boolean;
	hideBrand?: boolean;
	customCSS?: string;
	bgColor?: string;
	bgImage?: string;
	bgSize?: string;        // "cover" | "contain" | "100%" | "auto"
	bgPosition?: string;    // "center" | "top" | "bottom" | "left" | "right"
	bgRepeat?: string;      // "repeat" | "no-repeat" | "repeat-x" | "repeat-y"
	bgAttachment?: string;  // "scroll" | "fixed"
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
	uiType?: 'circle' | 'square' | 'slider';

	// Single product widget settings
	showTitle?: boolean;
	showPrice?: boolean;
	showDescription?: boolean;
	showButton?: boolean;
	imagePosition?: string;
	objectFit?: string;
	enableSlider?: boolean;
	customText?: string;
}

export interface WidgetComponentProps {
	widget: Widget;
	pageType?: string;
	className?: string;
	section?: boolean;
	themeSlug?: string;
	/** Route context for default-page sections (current product/category/…). */
	context?: import("@/contexts/page-context").PageRenderContext;
	/** Full shop config — passed so container widgets (e.g. row/columns) can
	 *  render their nested child widgets. */
	shopData?: import("@/types/shop").PublicShopConfig;
}
