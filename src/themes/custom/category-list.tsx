// themes/default/category-list.tsx
import { AllCategoriesSectionProps, CategoryCardProps, CategoryItem } from '@/types/category';
import Image from 'next/image';
import Link from 'next/link';

// Category Card Design Component
const CategoryCard = ({ category, onCategoryClick }: CategoryCardProps) => {
  const handleClick = () => {
    onCategoryClick(category.slug);
  };

  return (
    <div 
      className="category-card group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100"
      onClick={handleClick}
    >
      <div className="category-card__image-wrapper relative aspect-square bg-gray-50">
        {category.logo ? (
          <Image
            src={category.logo}
            alt={category.name}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="text-gray-400 text-2xl font-bold">
              {category.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
      
      <div className="category-card__content p-4">
        <h3 className="category-card__title text-sm font-medium text-gray-900 text-center truncate">
          {category.name}
        </h3>
        {category.productCount !== undefined && (
          <p className="category-card__count text-xs text-gray-500 text-center mt-1">
            {category.productCount} products
          </p>
        )}
      </div>
    </div>
  );
};

// Section Header Component
const SectionHeader = ({
  title,
  subtitle,
  showViewAll = false,
  onViewAllClick,
}: {
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
  onViewAllClick?: () => void;
}) => {
  if (!title && !subtitle) return null;

  return (
    <div className="section-header flex items-center justify-between mb-6">
      <div>
        {title && (
          <h2 className="section-header__title text-2xl font-bold text-gray-900 mb-2">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="section-header__subtitle text-gray-600">
            {subtitle}
          </p>
        )}
      </div>
      
      {showViewAll && onViewAllClick && (
        <button
          onClick={onViewAllClick}
          className="section-header__view-all text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          View All →
        </button>
      )}
    </div>
  );
};

// Loading Skeleton Component
const CategoryGridSkeleton = ({ count = 8 }: { count?: number }) => {
  return (
    <div className="category-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="category-skeleton bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100"
        >
          <div className="skeleton-image aspect-square bg-gray-200 animate-pulse" />
          <div className="skeleton-content p-4">
            <div className="skeleton-title h-4 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="skeleton-count h-3 bg-gray-200 rounded animate-pulse w-2/3 mx-auto" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Error State Component
const ErrorState = ({ error, onRetry }: { error: string; onRetry?: () => void }) => {
  return (
    <div className="error-state text-center py-12">
      <div className="error-icon text-red-400 mb-4">
        <svg
          className="mx-auto h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
      </div>
      <h3 className="error-title text-lg font-medium text-gray-900 mb-2">
        Something went wrong
      </h3>
      <p className="error-message text-gray-600 mb-4">{error}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="error-retry-btn bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

// Empty State Component
const EmptyState = ({ message = "No categories found" }: { message?: string }) => {
  return (
    <div className="empty-state text-center py-12">
      <div className="empty-icon text-gray-400 mb-4">
        <svg
          className="mx-auto h-12 w-12"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
      </div>
      <h3 className="empty-title text-lg font-medium text-gray-900 mb-2">
        No categories available
      </h3>
      <p className="empty-message text-gray-600">{message}</p>
    </div>
  );
};

// Main Category List Design Component
const CategoryList = ({
  categories,
  loading,
  error,
  sectionHeader,
  windowWidth,
  settings = {},
  className = '',
  onCategoryClick,
  onViewAllClick,
}: AllCategoriesSectionProps) => {
  // Determine grid columns based on window width and settings
  const getGridCols = () => {
    const defaultCols = {
      base: 'grid-cols-2',
      sm: 'sm:grid-cols-3',
      md: 'md:grid-cols-4',
      lg: 'lg:grid-cols-5',
      xl: 'xl:grid-cols-6',
    };

    if (settings.gridCols) {
      return settings.gridCols;
    }

    if (windowWidth < 640) return defaultCols.base;
    if (windowWidth < 768) return `${defaultCols.base} ${defaultCols.sm}`;
    if (windowWidth < 1024) return `${defaultCols.base} ${defaultCols.sm} ${defaultCols.md}`;
    if (windowWidth < 1280) return `${defaultCols.base} ${defaultCols.sm} ${defaultCols.md} ${defaultCols.lg}`;
    
    return `${defaultCols.base} ${defaultCols.sm} ${defaultCols.md} ${defaultCols.lg} ${defaultCols.xl}`;
  };

  const containerClasses = [
    'category-list-section',
    settings.backgroundColor && `bg-${settings.backgroundColor}`,
    settings.padding || 'py-8',
    className,
  ].filter(Boolean).join(' ');

  const gridClasses = [
    'category-grid grid gap-4',
    getGridCols(),
    settings.gap && `gap-${settings.gap}`,
  ].filter(Boolean).join(' ');

  // Handle error state
  if (error && !loading) {
    return (
      <section className={containerClasses}>
        <div className="container mx-auto px-4">
          <SectionHeader {...sectionHeader} onViewAllClick={onViewAllClick} />
          <ErrorState error={error} />
        </div>
      </section>
    );
  }

  // Handle loading state
  if (loading && categories.length === 0) {
    return (
      <section className={containerClasses}>
        <div className="container mx-auto px-4">
          <SectionHeader {...sectionHeader} onViewAllClick={onViewAllClick} />
          <CategoryGridSkeleton count={12} />
        </div>
      </section>
    );
  }

  // Handle empty state
  if (!loading && categories.length === 0) {
    return (
      <section className={containerClasses}>
        <div className="container mx-auto px-4">
          <SectionHeader {...sectionHeader} onViewAllClick={onViewAllClick} />
          <EmptyState />
        </div>
      </section>
    );
  }

  return (
    <section className={containerClasses}>
      <div className="container mx-auto px-4">
        <SectionHeader {...sectionHeader} onViewAllClick={onViewAllClick} />
        
        <div className={gridClasses}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onCategoryClick={onCategoryClick}
            />
          ))}
        </div>
        
        {loading && categories.length > 0 && (
          <div className="loading-more flex justify-center mt-6">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryList;