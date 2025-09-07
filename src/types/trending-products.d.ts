// =============================================================================
// TRENDING PRODUCTS TYPES
// =============================================================================

import { WidgetSettings } from "./builder";
import { ProductItemV2 } from "./product";

export interface TrendingProductsProps {
	// Data
	products: ProductItemV2[];
	loading: boolean;
	error: any;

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
}