// themes/default/search-page.tsx
'use client';

import { SearchPageProps, SearchParams, SearchResultItem } from '@/types/search';
import { useState } from 'react';
import Image from 'next/image';

// Search Result Item Component
const SearchResultCard = ({ 
  product, 
  onProductClick 
}: { 
  product: SearchResultItem; 
  onProductClick: (slug: string) => void;
}) => {
  const handleCardClick = () => {
    onProductClick(product.slug);
  };

  return (
    <div 
      className="search-result-card group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer border border-gray-100"
      onClick={handleCardClick}
    >
      {/* Product Image */}
      <div className="search-result__image-wrapper relative aspect-square overflow-hidden bg-gray-100">
        {product.thumbnail ? (
          <Image
            src={product.thumbnail}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
        
        {/* Discount Badge */}
        {product.discount && product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
            -{product.discount}%
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="search-result__content p-4">
        <h3 className="search-result__title text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.highlightedTitle ? (
            <span dangerouslySetInnerHTML={{ __html: product.highlightedTitle }} />
          ) : (
            product.name
          )}
        </h3>
        
        {/* Price */}
        <div className="search-result__price flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.discounted_price || product.price}
          </span>
          {product.discounted_price && product.discounted_price < product.price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.price}
            </span>
          )}
        </div>

        {/* Rating */}
        {product.review && product.review.avgRating && (
          <div className="search-result__rating flex items-center gap-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.review?.avgRating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600">({product.review.totalReview || 0})</span>
          </div>
        )}

        {/* Stock Status */}
        <div className="search-result__stock">
          <span className={`text-xs px-2 py-1 rounded ${
            (typeof product.stockQuantity === 'number' ? product.stockQuantity > 0 : parseInt(product.stockQuantity.toString()) > 0) ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {(typeof product.stockQuantity === 'number' ? product.stockQuantity > 0 : parseInt(product.stockQuantity.toString()) > 0) ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
};

// Search Filters Component
const SearchFilters = ({ 
  filters, 
  activeFilters, 
  onFilter, 
  onClearFilters 
}: {
  filters: any;
  activeFilters: any;
  onFilter: (filters: Partial<SearchParams>) => void;
  onClearFilters: () => void;
}) => {
  const [priceMin, setPriceMin] = useState(activeFilters.priceMin || '');
  const [priceMax, setPriceMax] = useState(activeFilters.priceMax || '');

  const handlePriceFilter = () => {
    const min = priceMin ? parseFloat(priceMin) : undefined;
    const max = priceMax ? parseFloat(priceMax) : undefined;
    onFilter({ priceMin: min, priceMax: max });
  };

  const handleCategoryFilter = (categorySlug: string) => {
    onFilter({ category: categorySlug });
  };

  const handleBrandFilter = (brandSlug: string) => {
    onFilter({ brand: brandSlug });
  };

  return (
    <div className="search-filters bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Categories */}
      {filters.categories && filters.categories.length > 0 && (
        <div className="filter-section mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
          <div className="space-y-2">
            {filters.categories.slice(0, 5).map((category: any) => (
              <label key={category.id} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={activeFilters.category === category.slug}
                  onChange={() => handleCategoryFilter(category.slug)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {category.name} ({category.productCount})
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Brands */}
      {filters.brands && filters.brands.length > 0 && (
        <div className="filter-section mb-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Brands</h4>
          <div className="space-y-2">
            {filters.brands.slice(0, 5).map((brand: any) => (
              <label key={brand.id} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="brand"
                  checked={activeFilters.brand === brand.slug}
                  onChange={() => handleBrandFilter(brand.slug)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {brand.name} ({brand.productCount})
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="filter-section mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handlePriceFilter}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Stock Status */}
      <div className="filter-section">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Availability</h4>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={activeFilters.inStock || false}
            onChange={(e) => onFilter({ inStock: e.target.checked })}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
        </label>
      </div>
    </div>
  );
};

// Sort Component
const SearchSort = ({ 
  onSort, 
  activeSort = 'relevance' 
}: {
  onSort: (sortBy: string) => void;
  activeSort?: string;
}) => {
  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' },
    { value: 'rating', label: 'Highest Rated' },
  ];

  return (
    <div className="search-sort flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">Sort by:</span>
      <select
        value={activeSort}
        onChange={(e) => onSort(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Empty State Component
const EmptyState = ({ searchQuery }: { searchQuery: string }) => {
  return (
    <div className="search-empty-state text-center py-12">
      <div className="empty-icon text-gray-400 mb-4">
        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
      <p className="text-gray-600 mb-4">
        No products found for "{searchQuery}". Try adjusting your search terms or filters.
      </p>
      <div className="text-sm text-gray-500">
        <p>Suggestions:</p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Check your spelling</li>
          <li>Use more general terms</li>
          <li>Try different keywords</li>
          <li>Remove filters to broaden your search</li>
        </ul>
      </div>
    </div>
  );
};

// Loading State Component
const LoadingState = () => {
  return (
    <div className="search-loading-state grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="search-skeleton bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
          <div className="aspect-square bg-gray-200 animate-pulse" />
          <div className="p-4">
            <div className="h-4 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Main Search Page Component
const SearchPage = (props: SearchPageProps & {
  onSearch: (query: string) => void;
  onFilter: (filters: Partial<SearchParams>) => void;
  onClearFilters: () => void;
  onLoadMore: () => void;
  onProductClick: (slug: string) => void;
  onCategoryClick: (slug: string) => void;
  onBrandClick: (slug: string) => void;
}) => {
  const {
    searchResults,
    loading,
    error,
    searchQuery,
    totalResults,
    searchFilters,
    settings = {},
    onSearch,
    onFilter,
    onClearFilters,
    onLoadMore,
    onProductClick,
    className = '',
  } = props;

  const {
    showFilters = true,
    enableInfiniteScroll = true,
  } = settings;

  const [activeSort, setActiveSort] = useState('relevance');
  const [activeFilters, setActiveFilters] = useState({});

  const handleSort = (sortBy: string) => {
    setActiveSort(sortBy);
    onFilter({ sortBy: sortBy as any });
  };

  const handleFilter = (filters: Partial<SearchParams>) => {
    setActiveFilters(prev => ({ ...prev, ...filters }));
    onFilter(filters);
  };

  const handleClearFilters = () => {
    setActiveFilters({});
    onClearFilters();
  };

  return (
    <div className={`search-page min-h-screen bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="search-header mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Search Results
              </h1>
              {!loading && (
                <p className="text-gray-600">
                  {totalResults > 0 ? (
                    <>
                      Showing {totalResults} result{totalResults !== 1 ? 's' : ''} for "{searchQuery}"
                    </>
                  ) : (
                    <>No results found for "{searchQuery}"</>
                  )}
                </p>
              )}
            </div>
            
            {!loading && searchResults.length > 0 && (
              <SearchSort onSort={handleSort} activeSort={activeSort} />
            )}
          </div>
        </div>

        <div className="search-content grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="search-sidebar lg:col-span-1">
              <SearchFilters
                filters={searchFilters}
                activeFilters={activeFilters}
                onFilter={handleFilter}
                onClearFilters={handleClearFilters}
              />
            </div>
          )}

          {/* Main Content */}
          <div className={`search-main ${showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
            {/* Error State */}
            {error && (
              <div className="search-error bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {/* Loading State */}
            {loading && searchResults.length === 0 && <LoadingState />}

            {/* Results Grid */}
            {!loading && searchResults.length > 0 && (
              <div className="search-results">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {searchResults.map((product) => (
                    <SearchResultCard
                      key={product.id}
                      product={product}
                      onProductClick={onProductClick}
                    />
                  ))}
                </div>

                {/* Load More Button */}
                {enableInfiniteScroll && (
                  <div className="search-load-more text-center mt-8">
                    <button
                      onClick={onLoadMore}
                      disabled={loading}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {loading ? 'Loading...' : 'Load More Products'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Empty State */}
            {!loading && searchResults.length === 0 && !error && (
              <EmptyState searchQuery={searchQuery} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;