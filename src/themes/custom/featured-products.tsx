// =============================================================================
// FEATURED PRODUCTS PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import ProductList from "@/components/product/product-list";
import ProductRowSkeleton from "@/components/product/product-row-skeleton";
import ProductRowSlider from "@/components/product/products-slider";
import { FeaturedProductsProps } from "@/types/product-slider";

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
	// Show error state
	if (error && !loading) {
		return (
			<div className={sectionClasses}>
				<div className={containerClasses}>
					<div className="text-center py-8">
						<p className="text-red-600 mb-4">
							Failed to load products
						</p>
						<button
							onClick={() => window.location.reload()}
							className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
							Try Again
						</button>
					</div>
				</div>
			</div>
		);
	}

	// Show loading state
	if (loading && products.length === 0) {
		return (
			<div className={sectionClasses}>
				<div className={containerClasses}>
					<ProductRowSkeleton />
				</div>
			</div>
		);
	}

	// No products found
	if (!products?.length && !loading) {
		return null;
	}

	return (
		<div className={sectionClasses}>
			<div className={containerClasses}>
				{isSlider ? (
					<ProductRowSlider
						products={products}
						loading={loading}
						settings={settings}
						colLimit={5}
						animated={false}
						uid="featuredProducts"
						onProductClick={onProductClick}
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
