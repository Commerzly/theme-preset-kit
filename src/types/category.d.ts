// =============================================================================
// TYPES
// =============================================================================

export interface CategoryItem {
	id: number;
	name: string;
	slug: string;
	logo?: string;
	description?: string;
	productCount?: number;
}

export interface SectionHeaderType {
	title?: string;
	subtitle?: string;
	showViewAll?: boolean;
}

export interface WidgetSectionProps {
	widget?: {
		id?: string;
		data?: {
			settings?: {
				backgroundColor?: string;
				padding?: string;
				margin?: string;
				borderRadius?: string;
				// Add other style settings
			};
			sectionHeader?: SectionHeaderType;
		};
		className?: string;
	};
}

export interface CategoryCardProps {
	category: CategoryItem;
	onCategoryClick: (slug: string) => void;
}

export interface AllCategoriesSectionProps {
	// Data
	categories: CategoryItem[];
	loading: boolean;
	error: string | null;
	sectionHeader?: SectionHeaderType;
	windowWidth: number;
	filter?: any;
	handleSearchChange?: (searchTerm: string) => void;
	enableSearch?: boolean;
	// Settings
	settings: any;
	className?: string;
	uiType?: 'circle' | 'square' | 'slider';

	// Actions
	onCategoryClick: (slug: string) => void;
	onViewAllClick?: () => void;
}
