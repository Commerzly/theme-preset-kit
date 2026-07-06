// types/search.d.ts - Search module types
import { ProductItemV2, ProductListResponse, ProductFilterParams } from './product';
import { CategoryItem } from './api-types';

// Search parameters interface
export interface SearchParams extends ProductFilterParams {
  searchQuery: string;
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating';
  inStock?: boolean;
  attributes?: { [key: string]: string[] };
}

// Search result item interface  
export interface SearchResultItem extends ProductItemV2 {
  relevanceScore?: number;
  matchedFields?: string[];
  highlightedTitle?: string;
  highlightedDescription?: string;
  // Additional properties for search display  
  id?: number;
  discount?: number;
}

// Search response interface
export interface SearchResponse extends ProductListResponse<SearchResultItem> {
  searchQuery: string;
  totalDuration: number;
  suggestions?: string[];
  categories?: CategorySearchResult[];
  brands?: BrandSearchResult[];
  priceRange?: {
    min: number;
    max: number;
  };
}

// Category search result
export interface CategorySearchResult {
  id: number;
  name: string;
  slug: string;
  productCount: number;
}

// Brand search result  
export interface BrandSearchResult {
  id: number;
  name: string;
  slug: string;
  productCount: number;
}

// Search filter options
export interface SearchFilters {
  categories: CategorySearchResult[];
  brands: BrandSearchResult[];
  priceRange: {
    min: number;
    max: number;
  };
  attributes: SearchAttributeFilter[];
}

// Search attribute filter
export interface SearchAttributeFilter {
  name: string;
  values: SearchAttributeValue[];
}

// Search attribute value
export interface SearchAttributeValue {
  value: string;
  count: number;
}

// Search suggestions
export interface SearchSuggestion {
  query: string;
  type: 'product' | 'category' | 'brand';
  count: number;
}

// Search analytics
export interface SearchAnalytics {
  query: string;
  results_count: number;
  clicked_items?: string[];
  session_id?: string;
  user_id?: string;
}

// Component Props
export interface SearchPageProps {
  // Data
  searchResults: SearchResultItem[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  totalResults: number;
  currentPage: number;
  totalPages: number;
  filters?: SearchFilters;
  hasMore?: boolean;

  // Filter data (category-format for shared FilterSidebar)
  brands?: any[];
  categories?: any[];
  filterAttributes?: any;
  activeFilters?: any;

  // Actions
  updateSearchQuery?: (query: string) => void;
  updateFilters?: (filters: Partial<SearchParams>) => void;
  onFilterChange?: (filters: any) => void;
  loadMore?: () => void;
  sortBy?: (sort: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating') => void;
  clearFilters?: () => void;
  onProductClick?: (productSlug: string) => void;

  // Settings
  settings?: {
    showFilters?: boolean;
    showSuggestions?: boolean;
    showCategories?: boolean;
    showBrands?: boolean;
    enableInfiniteScroll?: boolean;
    itemsPerPage?: number;
    sortOptions?: string[];
  };

  className?: string;
}

export interface SearchContainerProps {
  searchQuery: string;
  // Builder-preview override: render these as results instead of searching.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  previewProducts?: any[];
  children: (props: SearchPageProps & {
    // Actions
    onSearch: (query: string) => void;
    onFilter: (filters: Partial<SearchParams>) => void;
    onClearFilters: () => void;
    onLoadMore: () => void;
    onProductClick: (productSlug: string) => void;
    onCategoryClick: (categorySlug: string) => void;
    onBrandClick: (brandSlug: string) => void;
  }) => React.ReactNode;
}