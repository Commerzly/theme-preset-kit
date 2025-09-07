// =============================================================================
// TYPES
// =============================================================================

import { WidgetSettings } from "./builder";
import { ProductItemV2 } from "./product";

export interface FeaturedImageUrl {
	url?: string;
	urlType?: string;
	hyperLinkText?: string;
}

export interface PopularProductsProps {
	// Data
	products: ProductItemV2[];
	loading: boolean;
	error: any;
	featuredImage: string;
	featuredImageUrl: FeaturedImageUrl | null;

	// Layout
	direction: "left" | "right";
	layoutClasses: string;
	imageContainerClasses: string;
	productsContainerClasses: string;
	sectionClasses: string;

	// Settings
	settings: WidgetSettings;

	// Actions
	onFeaturedImageClick: () => void;
	onProductClick: (product: ProductItemV2) => void;
}