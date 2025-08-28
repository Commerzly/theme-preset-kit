// =============================================================================
// TRENDING PRODUCTS PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import ProductRowSkeleton from "@/components/product/product-row-skeleton";
import ProductCardContainer from "@/containers/product-card-container";
import { TrendingProductsProps } from "@/types/trending-products";
import { ProductItemV2 } from "@/types/product";

// Products Grid Component
const ProductsGrid = ({
	products,
	settings,
	onProductClick,
	onAddToCart,
}: {
	products: ProductItemV2[];
	settings: any;
	onProductClick: (product: ProductItemV2) => void;
	onAddToCart: (product: ProductItemV2) => void;
}) => (
	<div className={settings.containerType === "full" ? "px-4" : "container"}>
		<div 
			className="grid gap-4"
			style={settings.gridStyle}
		>
			{products.map((product, i) => (
				<ProductCardContainer
					key={i}
					version="v2"
					productV2={product}
					type="lg"
					settings={settings}
					onClick={() => onProductClick(product)}
				/>
			))}
		</div>
	</div>
);

// Loading Component
const TrendingProductsLoading = ({ gridClasses }: { gridClasses: string }) => (
	<div className="container mx-auto px-4">
		<ProductRowSkeleton />
		<div className="mb-4" />
		<ProductRowSkeleton />
	</div>
);

// Error Component
const TrendingProductsError = ({ error }: { error: any }) => (
	<div className="container mx-auto px-4">
		<div className="text-center py-8">
			<p className="text-red-600 mb-4">Failed to load trending products</p>
			<button
				onClick={() => window.location.reload()}
				className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Main TrendingProducts Component
const TrendingProducts = ({
	products,
	loading,
	error,
	gridClasses,
	gridStyle,
	sectionClasses,
	settings,
	onProductClick,
	onAddToCart,
}: TrendingProductsProps) => {
	// Show loading state
	if (loading && products.length === 0) {
		return (
			<div className={sectionClasses}>
				<TrendingProductsLoading gridClasses={gridClasses} />
			</div>
		);
	}

	// Show error state
	if (error && !loading) {
		return (
			<div className={sectionClasses}>
				<TrendingProductsError error={error} />
			</div>
		);
	}

	// No products found
	if (!products?.length && !loading) {
		return null;
	}

	return (
		<div className={sectionClasses}>
			{loading && (
				<div className="container mx-auto px-4">
					<ProductRowSkeleton />
					<div className="mb-4" />
					<ProductRowSkeleton />
				</div>
			)}

			<div className={gridClasses} style={gridStyle}>
				{products.map((product, i) => (
					<ProductCardContainer
						key={i}
						version="v2"
						productV2={product}
						type="lg"
						settings={settings}
						onClick={() => onProductClick(product)}
					/>
				))}
			</div>
		</div>
	);
};

export default TrendingProducts;