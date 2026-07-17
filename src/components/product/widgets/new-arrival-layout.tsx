// =============================================================================
// NEW ARRIVAL — SHARED LAYOUT (theme-agnostic geometry)
// =============================================================================
// Lifted from themes/default. Themes only restyle the product card.
// =============================================================================

import {
  Link,
  ProductCardContainer,
  ProductItemV2,
  ProductRowSkeleton,
  WidgetSettings,
} from "@/themes/imports";

interface NewArrivalProps {
  products: ProductItemV2[];
  loading?: boolean;
  error?: unknown;
  settings: WidgetSettings;
  className?: string;
  title?: string;
  link?: { url?: string; hyperLinkText?: string } | null;
  themeSlug?: string;
}

const NewArrival = ({
  products,
  loading,
  settings,
  className = "",
  title = "New Arrivals",
  link,
  themeSlug,
}: NewArrivalProps) => {
  const containerType = (settings as any)?.containerType || "container";
  const wrapper = containerType === "full" ? "" : "container mx-auto";

  if (loading && (!products || products.length === 0)) {
    return (
      <div className={`new-arrival-section pb-4 ${className}`}>
        <div className={wrapper}>
          <ProductRowSkeleton />
        </div>
      </div>
    );
  }

  if (!products?.length) return null;

  return (
    <div className={`new-arrival-section pb-4 ${className}`}>
      <div className={wrapper}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{title}</h2>
          {link?.url && (
            <Link
              href={link.url}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              {link.hyperLinkText || "View All"}
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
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
    </div>
  );
};

export default NewArrival;
