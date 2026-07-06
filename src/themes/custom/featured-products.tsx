// =============================================================================
// FEATURED PRODUCTS PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	ProductList,
	ProductRowSkeleton,
	ProductRowSlider,
	FeaturedProductsProps,
} from "../imports";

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
							className="bg-magenta text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-600 transition-colors">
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
