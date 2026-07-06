// =============================================================================
// TRENDING PRODUCTS TYPES
// =============================================================================

import { WidgetSettings } from "./builder";
import { ProductItemV2 } from "./product";

export interface FeaturedImageData {
	image: string;
	link?: {
		url: string;
		urlType: string;
	};
}

export interface TrendingProductsProps {
	// Data - Original (backward compatible)
	products: ProductItemV2[];
	loading: boolean;
	error: any;

	// Data - Dual Product Sources (new)
	leftProducts?: ProductItemV2[];
	mainProducts?: ProductItemV2[];
	leftLoading?: boolean;
	mainLoading?: boolean;

	// Titles
	leftTitle?: string;
	mainTitle?: string;

	// Featured Banner
	featuredImage?: FeaturedImageData;

	// Container Height (for slider sync)
	containerHeight?: number;

	// Layout
	gridClasses: string;
	gridStyle: React.CSSProperties;
	sectionClasses: string;

	// Settings
	settings: WidgetSettings & {
		col: number;
		showButton: boolean;
		objectFit: string;
		gap: number;
		containerType: string;
	};

	// Actions
	onProductClick: (product: ProductItemV2) => void;
	onAddToCart: (product: ProductItemV2) => void;

	// Theme
	themeSlug?: string;
}
