// =============================================================================
// SINGLE PRODUCT WIDGET TYPES
// =============================================================================

import { WidgetSettings } from "./builder";
import { CarouselOptions } from "./carousel";
import { ProductItemV2 } from "./product";

export interface SingleProductWidgetProps {
	// Data
	product: ProductItemV2;
	products: ProductItemV2[];
	loading: boolean;
	error: any;

	// Slider State
	activeIndex: number;

	// Layout
	layoutClasses: string;
	sectionClasses: string;

	// Settings
	settings: WidgetSettings;

	// Carousel Configuration
	carouselOptions: CarouselOptions;

	// Actions
	onProductClick: (product: ProductItemV2) => void;
	onAddToCart: (product: ProductItemV2) => void;
	onBuyNow: (product: ProductItemV2) => void;
	onProductSelect: (index: number) => void;
}