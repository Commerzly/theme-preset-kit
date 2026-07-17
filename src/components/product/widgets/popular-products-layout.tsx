// =============================================================================
// POPULAR PRODUCTS — SHARED LAYOUT (theme-agnostic geometry)
// =============================================================================
// Lifted from themes/default. Themes only restyle the product card.
// =============================================================================

import {
  FeaturedImageUrl,
  getS3ImageUrl,
  Image,
  placeholderImage,
  PopularProductsProps,
  ProductCardContainer,
  ProductItemV2,
  ProductRowSkeleton,
  WidgetSettings,
} from "@/themes/imports";

const FeaturedImage = ({
  featuredImage,
  featuredImageUrl,
  onFeaturedImageClick,
}: {
  featuredImage: string;
  featuredImageUrl: FeaturedImageUrl | null;
  onFeaturedImageClick: () => void;
}) => {
  const imageUrl = getS3ImageUrl(featuredImage, "MEDIA") || placeholderImage;

  return (
    <button
      onClick={onFeaturedImageClick}
      className={`block h-full w-full relative ${
        !featuredImageUrl?.url ? "cursor-default" : "cursor-pointer"
      }`}
    >
      <Image
        src={imageUrl}
        alt="banner"
        layout="fill"
        objectFit="cover"
        style={{ aspectRatio: 310 / 790, objectFit: "cover" }}
        className="w-full h-full"
      />
    </button>
  );
};

const ProductsGrid = ({
  products,
  settings,
  themeSlug,
}: {
  products: ProductItemV2[];
  settings: WidgetSettings;
  themeSlug?: string;
}) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
    {products?.slice(0, 8).map((product, i) => (
      <ProductCardContainer
        key={i}
        version="v2"
        productV2={product}
        type="lg"
        settings={settings}
        themeSlug={themeSlug}
      />
    ))}
  </div>
);

const PopularProductsLoading = () => (
  <div className="container mx-auto px-4">
    <ProductRowSkeleton />
    <div className="mb-4" />
    <ProductRowSkeleton />
  </div>
);

const PopularProductsError = () => (
  <div className="container mx-auto px-4">
    <div className="text-center py-8">
      <p className="text-red-600 mb-4">Failed to load popular products</p>
      <button
        onClick={() => window.location.reload()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
);

const PopularProducts = ({
  products,
  loading,
  error,
  featuredImage,
  featuredImageUrl,
  layoutClasses,
  imageContainerClasses,
  productsContainerClasses,
  sectionClasses,
  settings,
  onFeaturedImageClick,
  onProductClick,
  themeSlug,
}: PopularProductsProps & { themeSlug?: string }) => {
  if (loading && products.length === 0) {
    return (
      <div className={sectionClasses}>
        <PopularProductsLoading />
      </div>
    );
  }

  if (error && !loading) {
    return (
      <div className={sectionClasses}>
        <PopularProductsError />
      </div>
    );
  }

  if (!products?.length && !loading) return null;

  return (
    <div className={sectionClasses}>
      <div className="container mx-auto">
        <div className={layoutClasses}>
          <div className={imageContainerClasses}>
            <FeaturedImage
              featuredImage={featuredImage}
              featuredImageUrl={featuredImageUrl}
              onFeaturedImageClick={onFeaturedImageClick}
            />
          </div>

          <div className={productsContainerClasses}>
            <ProductsGrid
              products={products}
              settings={settings}
              themeSlug={themeSlug}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularProducts;
