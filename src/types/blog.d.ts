// =============================================================================
// TYPES
// =============================================================================

type BlogSelectionType = "all" | "select";
// "none" renders no pager at all — the renderer already falls through to that
// for any unrecognised value, and the page builder offers it as a choice.
type PaginationType = "infinite" | "pages" | "none";
type LayoutType = "full" | "container";

export interface BlogCategory {
	id: number;
	name: string;
	slug: string;
	description?: string;
}

export interface BlogTag {
	id: number;
	name: string;
	slug: string;
}

export interface BlogAuthor {
	id: number;
	name: string;
	email?: string;
	avatar?: string;
	bio?: string;
}

export interface BlogProduct {
	id: number;
	name: string;
	slug: string;
	thumbnail: string;
	price?: number;
}

export interface BlogItem {
	id: number;
	title: string;
	slug: string;
	excerpt: string;
	content?: string;
	featuredImage: string;
	status?: 'draft' | 'published' | 'archived';
	categories: BlogCategory[];
	tags: BlogTag[];
	authorId: number;
	author?: BlogAuthor;
	relatedProducts?: BlogProduct[];
	publishedAt?: string;
	createdAt: string;
	updatedAt: string;
	readTime?: number;
	viewCount?: number;
	
	// SEO
	seo?: {
		title?: string;
		description?: string;
		keywords?: string;
		image?: string;
	};
}

export interface BlogListResponse {
	data: BlogItem[];
	totalPage: number;
	totalResult: number;
	currentPage: number;
}

export interface SelectedBlog {
	id: number;
	title: string;
	category: string;
}

export interface WidgetConfig {
	blogSelection: BlogSelectionType;
	pagination: PaginationType;
	layout: LayoutType;
	sectionTitle: string;
}

export interface PaginationInfo {
	currentPage: number;
	totalPages: number;
	totalPosts: number;
	hasMore: boolean;
}

export interface BlogCardProps {
	blog: BlogItem;
	onBlogClick: (blog: BlogItem) => void;
	onCategoryClick: (category: BlogCategory) => void;
	onTagClick: (tag: BlogTag) => void;
	formatDate: (dateString: string) => string;
}

export interface NumberedPaginationProps {
	pagination: PaginationInfo;
	pageNumbers: (number | string)[];
	onPageChange: (page: number) => void;
}

export interface BlogWidgetProps {
	// Data
	blogs: BlogItem[];
	pagination: PaginationInfo;
	config: WidgetConfig;

	// State
	loading: boolean;
	loadingMore: boolean;
	error: string | null;

	// Layout
	layoutClasses: string;
	pageNumbers: (number | string)[];

	// Actions
	onPageChange: (page: number) => void;
	onLoadMore: () => void;
	onBlogClick: (blog: BlogItem) => void;
	onCategoryClick: (category: BlogCategory) => void;
	onTagClick: (tag: BlogTag) => void;
	formatDate: (dateString: string) => string;
}

// Additional Types for Container+Design Architecture
export interface BlogFilterParams {
	currentPage?: number;
	perPage?: number;
	category?: string;
	tag?: string;
	search?: string;
	status?: 'draft' | 'published' | 'archived';
}

export interface BlogListProps {
	blogs: BlogItem[];
	loading: boolean;
	error: string | null;
	hasMore: boolean;
	onLoadMore: () => void;
	onBlogClick: (slug: string) => void;
	className?: string;
	gridCols?: string;
	showCategories?: boolean;
	showSearch?: boolean;
}

export interface BlogDetailProps {
	blog: BlogItem | null;
	loading: boolean;
	error: string | null;
	relatedBlogs?: BlogItem[];
	onCategoryClick: (slug: string) => void;
	onTagClick: (slug: string) => void;
	onProductClick: (slug: string) => void;
	onShareClick: () => void;
}

export interface BlogSidebarProps {
	categories: BlogCategory[];
	popularTags: BlogTag[];
	recentBlogs: BlogItem[];
	onCategoryClick: (slug: string) => void;
	onTagClick: (slug: string) => void;
	onBlogClick: (slug: string) => void;
}

export interface BlogBreadcrumbProps {
	title?: string;
	category?: string;
	categorySlug?: string;
	className?: string;
}

export interface BlogSearchProps {
	onSearch: (query: string) => void;
	placeholder?: string;
	className?: string;
}

export interface SectionHeaderType {
	title?: string;
	subtitle?: string;
	showViewAll?: boolean;
}

export interface BlogSectionProps {
	// Data
	blogs: BlogItem[];
	loading: boolean;
	error: string | null;
	sectionHeader?: SectionHeaderType;
	windowWidth: number;
	hasMore?: boolean;

	// Settings
	settings: any;
	className?: string;

	// Actions
	onBlogClick: (slug: string) => void;
	onViewAllClick?: () => void;
	onLoadMore?: () => void;
}
