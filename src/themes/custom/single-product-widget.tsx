// =============================================================================
// SINGLE PRODUCT WIDGET PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import { placeholderImage } from "@/lib/constant";
import { getS3ImageUrl } from "@/lib/utils";
import { SingleProductWidgetProps } from "@/types/single-product-widget";
import { ProductItemV2 } from "@/types/product";
import Image from "next/image";
import AnimatedButton from "@/components/ui/AnimatedButton";

// Product Image Component
const ProductImage = ({
	product,
	settings,
	onProductClick,
}: {
	product: ProductItemV2;
	settings: any;
	onProductClick: (product: ProductItemV2) => void;
}) => {
	const imageUrl = getS3ImageUrl(product.image, "MEDIA") || placeholderImage;

	return (
		<div className="flex-1 max-w-lg">
			<button
				onClick={() => onProductClick(product)}
				className="block w-full relative aspect-square overflow-hidden rounded-lg bg-gray-100">
				<Image
					src={imageUrl}
					alt={product.name}
					fill
					className="object-cover hover:scale-105 transition-transform duration-300"
					style={{
						objectFit: settings.objectFit || "contain",
					}}
					unoptimized={true}
				/>
			</button>
		</div>
	);
};

// Product Details Component
const ProductDetails = ({
	product,
	settings,
	onProductClick,
	onAddToCart,
	onBuyNow,
}: {
	product: ProductItemV2;
	settings: any;
	onProductClick: (product: ProductItemV2) => void;
	onAddToCart: (product: ProductItemV2) => void;
	onBuyNow: (product: ProductItemV2) => void;
}) => (
	<div className="flex-1 space-y-4">
		{settings.showTitle && (
			<button
				onClick={() => onProductClick(product)}
				className="text-left">
				<h3 className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
					{product.name}
				</h3>
			</button>
		)}

		{settings.showPrice && (
			<div className="flex items-center gap-3">
				<span className="text-3xl font-bold text-green-600">
					${product.salePrice || product.regularPrice}
				</span>
				{product.salePrice && product.regularPrice !== product.salePrice && (
					<span className="text-xl text-gray-500 line-through">
						${product.regularPrice}
					</span>
				)}
			</div>
		)}

		{settings.showDescription && product.excerpt && (
			<div className="prose prose-sm max-w-none">
				<p className="text-gray-600 leading-relaxed">
					{product.excerpt}
				</p>
			</div>
		)}

		{settings.showButton && (
			<div className="flex gap-3 pt-4">
				<AnimatedButton
					onClick={() => onAddToCart(product)}
					className="flex-1 py-3"
					btnType="primary"
					isAddToCart={true}>
					Add to Cart
				</AnimatedButton>
				<AnimatedButton
					onClick={() => onBuyNow(product)}
					className="flex-1 py-3"
					btnType="secondary">
					Buy Now
				</AnimatedButton>
			</div>
		)}
	</div>
);

// Loading Component
const SingleProductWidgetLoading = ({ layoutClasses }: { layoutClasses: string }) => (
	<div className={layoutClasses}>
		<div className="flex-1 max-w-lg">
			<div className="aspect-square bg-gray-200 animate-pulse rounded-lg"></div>
		</div>
		<div className="flex-1 space-y-4">
			<div className="h-8 bg-gray-200 animate-pulse rounded w-3/4"></div>
			<div className="h-6 bg-gray-200 animate-pulse rounded w-1/2"></div>
			<div className="space-y-2">
				<div className="h-4 bg-gray-200 animate-pulse rounded"></div>
				<div className="h-4 bg-gray-200 animate-pulse rounded w-5/6"></div>
			</div>
			<div className="flex gap-3 pt-4">
				<div className="flex-1 h-12 bg-gray-200 animate-pulse rounded-lg"></div>
				<div className="flex-1 h-12 bg-gray-200 animate-pulse rounded-lg"></div>
			</div>
		</div>
	</div>
);

// Error Component
const SingleProductWidgetError = ({ error }: { error: any }) => (
	<div className="container mx-auto px-4">
		<div className="text-center py-8">
			<p className="text-red-600 mb-4">Failed to load product</p>
			<button
				onClick={() => window.location.reload()}
				className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Main SingleProductWidget Component
const SingleProductWidget = ({
	product,
	loading,
	error,
	layoutClasses,
	sectionClasses,
	imagePosition,
	settings,
	onProductClick,
	onAddToCart,
	onBuyNow,
}: SingleProductWidgetProps) => {
	// Show loading state
	if (loading && !product) {
		return (
			<div className={sectionClasses}>
				<SingleProductWidgetLoading layoutClasses={layoutClasses} />
			</div>
		);
	}

	// Show error state
	if (error && !loading) {
		return (
			<div className={sectionClasses}>
				<SingleProductWidgetError error={error} />
			</div>
		);
	}

	// No product found
	if (!product && !loading) {
		return null;
	}

	return (
		<div className={sectionClasses}>
			<div className={layoutClasses}>
				<ProductImage
					product={product}
					settings={settings}
					onProductClick={onProductClick}
				/>
				<ProductDetails
					product={product}
					settings={settings}
					onProductClick={onProductClick}
					onAddToCart={onAddToCart}
					onBuyNow={onBuyNow}
				/>
			</div>
		</div>
	);
};

export default SingleProductWidget;