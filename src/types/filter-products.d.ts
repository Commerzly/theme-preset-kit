// =============================================================================
// TYPES
// =============================================================================

export interface TabLink {
	url?: string;
	urlType?: string;
	hyperLinkText?: string;
}

export interface TabItem {
	id?: string;
	name: string;
	logo?: string;
	products?: LogicalProductItemsType;
	link?: TabLink;
}

export interface SectionHeaderFilterProps {
	// Data
	title: string;
	filterItems: TabItem[];
	filterIndex: number;
	btnText?: string;
	link?: string;

	// Layout
	align?: "left" | "center" | "right";
	randomKey: string;

	// Settings
	settings: any;

	// Actions
	onFilterChange: (index: number) => void;
	onLinkClick?: () => void;
}

export interface FilterProductsProps {
	// Data
	products: ProductItemV2[];
	tabs: TabItem[];
	selectedIndex: number;
	loading: boolean;
	error: any;

	// Layout
	sectionClasses: string;

	// Settings
	settings: WidgetSettings;
	widgetId: string;

	// Actions
	onTabChange: (index: number) => void;
	onTabLinkClick: (tab: TabItem) => void;
}
