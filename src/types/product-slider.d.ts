import { ProductItem, ProductItemV2, WidgetSettings } from "./product";

export interface ProductRowSliderProps {
	products: ProductItemV2[];
	loading: boolean;
	settings: WidgetSettings;
	colLimit: number;
	animated: boolean;
	uid: string;
	onProductClick: (product: ProductItemV2) => void;
}

export interface ProductListProps {
	products: ProductItem[];
	productsV2: ProductItemV2[];
	loading: boolean;
	settings: WidgetSettings;
	onProductClick: (product: ProductItem | ProductItemV2) => void;
}

export interface FeaturedProductsProps {
	// Data
	products: ProductItemV2[];
	loading: boolean;
	error: any;

	// Settings
	settings: WidgetSettings;
	isSlider: boolean;
	containerClasses: string;
	sectionClasses: string;

	// Actions
	onProductClick: (product: ProductItemV2) => void;
}