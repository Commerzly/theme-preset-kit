// =============================================================================
// PRODUCT LIST COMPONENT
// =============================================================================

import React from 'react';
import { ProductListProps } from "../../types/product-slider";

// Mock ProductCardContainer for theme preview
const ProductCardContainer = ({ productV1, productV2, type, settings, ...props }: any) => (
	<div className="bg-white rounded-lg shadow-soft border border-gray-200 hover:shadow-medium transition-all duration-200 p-4">
		<div className="aspect-square bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
		<div className="space-y-2">
			<div className="h-4 bg-gray-200 rounded animate-pulse"></div>
			<div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
			<div className="h-4 bg-primary-200 rounded w-1/2 animate-pulse"></div>
		</div>
	</div>
);

const ProductList = ({
	products = [],
	productsV2 = [],
	loading = false,
	settings,
	onProductClick,
}: ProductListProps) => {
	if (loading && products.length === 0 && productsV2.length === 0) {
		return (
			<div className="w-full py-10 flex">
				<div className="mx-auto w-10 h-10 rounded-full border border-gray-300 border-b-transparent animate-spin"></div>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4 last:mb-0">
			{/* V1 Products */}
			{products.map((product, index) => (
				<ProductCardContainer
					key={index + "-" + product.id}
					version="v1"
					productV1={product}
					type="lg"
					settings={settings}
				/>
			))}

			{/* V2 Products */}
			{productsV2.map((product, index) => (
				<ProductCardContainer
					key={index + "-" + product.p_id}
					version="v2"
					productV2={product}
					type="lg"
					settings={settings}
				/>
			))}

			{loading && (
				<div className="col-span-full flex justify-center py-4">
					<div className="w-8 h-8 rounded-full border border-gray-300 border-b-transparent animate-spin"></div>
				</div>
			)}
		</div>
	);
};

export default ProductList;