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

	// Settings
	settings: any;
	className?: string;

	// Actions
	onCategoryClick: (slug: string) => void;
	onViewAllClick?: () => void;
}

export interface CategoryPageProps {
	// Data
	category: CategoryItem;
	products: any[];
	subcategories?: CategoryItem[];
	totalResults: number;
	totalProducts?: number;
	currentPage: number;
	totalPages: number;
	loading: boolean;
	productsLoading?: boolean;
	categoryLoading?: boolean;
	error: string | null;
	brands?: any[];
	attributes?: any[];
	activeFilters?: any;
	metaData?: any;

	// Settings
	settings?: any;
	className?: string;

	// Actions
	onProductClick: (productSlug: string) => void;
	onFilterChange: (filters: any) => void;
	onPageChange: (page: number) => void;
	onSortChange: (sortBy: string) => void;
	onProductLoadMore?: () => void;
	onBreadcrumbClick?: (slug: string) => void;
}