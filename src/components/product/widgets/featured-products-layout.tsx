// =============================================================================
// FEATURED PRODUCTS (product-slider) — SHARED LAYOUT (theme-agnostic geometry)
// =============================================================================
// Slider mode is universal here (carousel options merged from general/manfare),
// so the builder's isSlider toggle works on every theme. Cards resolve their
// theme inside ProductRowSlider / ProductList.
// =============================================================================

import {
  ProductList,
  ProductRowSkeleton,
  ProductRowSlider,
  FeaturedProductsProps,
  CarouselOptions,
} from "@/themes/imports";

const FeaturedProducts = ({
  products,
  loading,
  error,
  settings,
  isSlider,
  containerClasses,
  sectionClasses,
  onProductClick,
}: FeaturedProductsProps) => {
  const carouselOptions: CarouselOptions = {
    slidesPerView: 1.3,
    spaceBetween: 8,
    breakpoints: {
      500: { slidesPerView: 2, spaceBetween: 20 },
      800: { slidesPerView: Math.min(4.3 - 1, 3), spaceBetween: 20 },
      1200: { slidesPerView: 4.3, spaceBetween: 20 },
    },
    loop: false,
    autoplay: settings?.autoplay
      ? {
          delay: settings?.delay || 3500,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }
      : false,
    navigation: { enabled: true, hideOnSingleSlide: false },
    dragFree: false,
    containScroll: "trimSnaps" as const,
  };

  if (error && !loading) {
    return (
      <div className={sectionClasses}>
        <div className={containerClasses}>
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
      </div>
    );
  }

  if (loading && products.length === 0) {
    return (
      <div className={sectionClasses}>
        <div className={containerClasses}>
          <ProductRowSkeleton />
        </div>
      </div>
    );
  }

  if (!products?.length && !loading) return null;

  return (
    <div className={sectionClasses}>
      <div className={containerClasses}>
        {isSlider ? (
          <ProductRowSlider
            products={products}
            loading={loading}
            settings={settings}
            colLimit={4.3}
            navigation={{ enabled: true, hideOnSingleSlide: false }}
            animated={true}
            uid="featuredProducts"
            onProductClick={onProductClick}
            carouselOptions={carouselOptions}
          />
        ) : (
          <ProductList
            products={[]}
            productsV2={products}
            loading={loading}
            settings={settings}
            onProductClick={onProductClick as any}
          />
        )}
      </div>
    </div>
  );
};

export default FeaturedProducts;
