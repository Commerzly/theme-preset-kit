// =============================================================================
// FILTER PRODUCTS (tabbed) — SHARED LAYOUT (theme-agnostic geometry)
// =============================================================================
// Lifted from themes/default. Cards resolve their theme inside ProductRowSlider.
// =============================================================================

import {
  ProductRowSlider,
  SectionHeaderFilterContainer,
  getPageRoute,
  ProductActionService,
  FilterProductsProps,
} from "@/themes/imports";

const FilterProductsLoading = () => (
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {[...Array(5)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-lg mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-1"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
      ))}
    </div>
  </div>
);

const FilterProductsError = () => (
  <div className="container mx-auto px-4">
    <div className="text-center py-8">
      <p className="text-red-600 mb-4">Failed to load products</p>
      <button
        onClick={() => window.location.reload()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
);

const FilterProducts = ({
  products,
  tabs,
  selectedIndex,
  loading,
  error,
  sectionClasses,
  settings,
  widgetId,
  onTabChange,
}: FilterProductsProps) => {
  if (error && !loading) {
    return (
      <div className={sectionClasses}>
        <FilterProductsError />
      </div>
    );
  }

  const currentTab = tabs[selectedIndex];
  const tabLink = currentTab?.link
    ? getPageRoute(
        currentTab.link.urlType || "custom",
        currentTab.link.url || ""
      )
    : "";

  return (
    <div className={sectionClasses}>
      <SectionHeaderFilterContainer
        filterItems={tabs}
        index={widgetId}
        title={tabs[selectedIndex]?.name || ""}
        link={tabLink}
        btnText={currentTab?.link?.hyperLinkText}
        filterIndex={selectedIndex}
        setFilterIndex={onTabChange}
        settings={settings}
      />

      <div className="container mx-auto px-4 py-6">
        {loading && products.length === 0 ? (
          <FilterProductsLoading />
        ) : (
          <ProductRowSlider
            products={products}
            loading={loading}
            settings={settings}
            animated={true}
            uid={`filter-${widgetId}`}
            colLimit={5}
            onProductClick={(product) => {
              ProductActionService.product.viewProduct(product.slug);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default FilterProducts;
