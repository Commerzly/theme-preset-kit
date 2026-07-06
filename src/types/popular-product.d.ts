// =============================================================================
// TYPES
// =============================================================================

import { WidgetSettings } from "./builder";

export interface FeaturedImageUrl {
	url?: string;
	urlType?: string;
	hyperLinkText?: string;
}

export interface PopularProductsProps {
	// Data
	products: ProductItem[];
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
	onProductClick: (product: ProductItem) => void;

	// shop
	themeSlug?: string;
}
