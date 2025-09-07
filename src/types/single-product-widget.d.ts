// =============================================================================
// SINGLE PRODUCT WIDGET TYPES
// =============================================================================

import { WidgetSettings } from "./builder";
import { ProductItemV2 } from "./product";

export interface SingleProductWidgetProps {
	// Data
	product: ProductItemV2;
	loading: boolean;
	error: any;

	// Layout
	layoutClasses: string;
	sectionClasses: string;
	imagePosition: "left" | "right";

	// Settings
	settings: WidgetSettings & {
		showTitle: boolean;
		showPrice: boolean;
		showDescription: boolean;
		showButton: boolean;
		imagePosition: string;
		objectFit: string;
		containerType: string;
	};

	// Actions
	onProductClick: (product: ProductItemV2) => void;
	onAddToCart: (product: ProductItemV2) => void;
	onBuyNow: (product: ProductItemV2) => void;
}