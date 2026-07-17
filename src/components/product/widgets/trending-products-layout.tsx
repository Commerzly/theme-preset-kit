// =============================================================================
// TRENDING PRODUCTS — SHARED LAYOUT (theme-agnostic geometry)
// =============================================================================
// One shared layout for every theme. Themes only restyle the product card
// (via ProductCardContainer + themeSlug); this file owns the geometry.
//
// Two render modes, chosen by the SAVED data shape:
//   - Dual-source (builder saved leftProducts / mainProducts / featuredImage):
//       feature image CENTERED, 4 products left + 4 products right (desktop).
//       Tablet/mobile: feature image full-width banner on top, all cards wrap.
//   - Legacy single-source (only `products`, e.g. best-selling / old pages):
//       plain responsive grid — unchanged behaviour.
// =============================================================================

"use client";

import { RefObject } from "react";
import {
  ProductCardContainer,
  ProductRowSkeleton,
  TrendingProductsProps,
  ProductItemV2,
  Link,
  Image,
  getS3ImageUrl,
} from "@/themes/imports";

interface ExtendedTrendingProductsProps extends TrendingProductsProps {
  gridRef?: RefObject<HTMLDivElement>;
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

const SectionHeader = ({
  title,
  showViewAll = false,
  viewAllUrl = "#",
}: {
  title?: string;
  showViewAll?: boolean;
  viewAllUrl?: string;
}) => {
  if (!title) return null;
  return (
    <div className="flex gap-4 items-center justify-between mb-3">
      <h2 className="text-gray-700 text-lg sm:text-xl font-medium">{title}</h2>
      {showViewAll && (
        <Link
          href={viewAllUrl}
          className="text-sm text-primary hover:underline font-medium"
        >
          View All
        </Link>
      )}
    </div>
  );
};

const FeaturedImage = ({
  image,
  link,
  objectFit = "cover",
  className = "",
}: {
  image: string;
  link?: { url: string; urlType: string };
  objectFit?: string;
  className?: string;
}) => {
  const imageUrl = getS3ImageUrl(image);

  const img = (
    <Image
      src={imageUrl}
      alt="Featured"
      width={640}
      height={800}
      className={`w-full h-full rounded ${className}`}
      style={{ objectFit: (objectFit as any) || "cover" }}
    />
  );

  if (link?.url) {
    const href = link.urlType === "custom" ? link.url : `/${link.url}`;
    return (
      <Link href={href} className="block h-full">
        {img}
      </Link>
    );
  }
  return <div className="h-full">{img}</div>;
};

const CardGrid = ({
  products,
  settings,
  themeSlug,
  className = "",
}: {
  products: ProductItemV2[];
  settings: any;
  themeSlug?: string;
  className?: string;
}) => (
  <div className={`grid grid-cols-2 gap-4 content-start ${className}`}>
    {products.map((product, i) => (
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

const TrendingProductsError = () => (
  <div className="container mx-auto px-4">
    <div className="text-center py-8">
      <p className="text-red-600 mb-4">Failed to load trending products</p>
      <button
        onClick={() => window.location.reload()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

const TrendingProducts = ({
  products,
  loading,
  error,
  gridClasses,
  gridStyle,
  sectionClasses,
  settings,
  leftProducts,
  mainProducts,
  leftLoading,
  mainLoading,
  leftTitle,
  mainTitle,
  featuredImage,
  themeSlug,
  gridRef,
}: ExtendedTrendingProductsProps) => {
  const isDualSource = leftProducts !== undefined || mainProducts !== undefined;

  const containerClass =
    settings?.containerType === "full" ? "px-4" : "container";
  const objectFit = (settings as any)?.objectFit ?? "cover";

  // -------------------------------------------------------------------------
  // Legacy single-source (best-selling, old single-source pages)
  // -------------------------------------------------------------------------
  if (!isDualSource) {
    if (loading && products.length === 0) {
      return (
        <div className={sectionClasses}>
          <div className="container mx-auto px-4">
            <ProductRowSkeleton />
            <div className="mb-4" />
            <ProductRowSkeleton />
          </div>
        </div>
      );
    }
    if (error && !loading) {
      return (
        <div className={sectionClasses}>
          <TrendingProductsError />
        </div>
      );
    }
    if (!products?.length && !loading) return null;

    return (
      <div className={sectionClasses}>
        <div className={gridClasses} style={gridStyle}>
          {products.map((product, i) => (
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
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // Dual-source: feature image centered, 4 left / 4 right
  // -------------------------------------------------------------------------
  const perSide =
    Number((settings as any)?.productLimit) > 0
      ? Number((settings as any)?.productLimit)
      : 4;

  const left = (leftProducts || []).slice(0, perSide);
  const right = (mainProducts || []).slice(0, perSide);
  const anyLoading = !!leftLoading || !!mainLoading;

  // Nothing to show
  if (!left.length && !right.length && !anyLoading) return null;

  if (error && !anyLoading && !left.length && !right.length) {
    return (
      <div className={sectionClasses}>
        <TrendingProductsError />
      </div>
    );
  }

  const hasImage = !!featuredImage?.image;

  return (
    <div className={sectionClasses}>
      <div className={containerClass}>
        {/* ---------- Desktop: 4 left | image | 4 right ---------- */}
        <div className="hidden lg:grid gap-4 items-stretch lg:grid-cols-[1fr_minmax(240px,320px)_1fr]">
          <div>
            <SectionHeader title={leftTitle} />
            {leftLoading ? (
              <ProductRowSkeleton />
            ) : (
              <CardGrid products={left} settings={settings} themeSlug={themeSlug} />
            )}
          </div>

          {hasImage && (
            <div className="min-h-full">
              <FeaturedImage
                image={featuredImage!.image}
                link={featuredImage!.link}
                objectFit={objectFit}
                className="min-h-[300px]"
              />
            </div>
          )}

          <div ref={gridRef}>
            <SectionHeader
              title={mainTitle}
              showViewAll={settings?.showButton}
            />
            {mainLoading ? (
              <ProductRowSkeleton />
            ) : (
              <CardGrid products={right} settings={settings} themeSlug={themeSlug} />
            )}
          </div>
        </div>

        {/* ---------- Tablet / mobile: image banner on top, cards wrap ---------- */}
        <div className="lg:hidden">
          {hasImage && (
            <div className="mb-4">
              <FeaturedImage
                image={featuredImage!.image}
                link={featuredImage!.link}
                objectFit={objectFit}
                className="max-h-[220px]"
              />
            </div>
          )}
          <SectionHeader title={mainTitle} showViewAll={settings?.showButton} />
          {anyLoading ? (
            <ProductRowSkeleton />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...left, ...right].map((product, i) => (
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
          )}
        </div>
      </div>
    </div>
  );
};

export default TrendingProducts;
