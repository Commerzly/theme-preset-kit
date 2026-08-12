// =============================================================================
// SINGLE PRODUCT PAGE PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	ProductTopContainer,
	ProductDescriptionContainer,
	SingleProductPageProps,
} from "../imports";

// Page Loading Component
const PageLoading = () => (
	<div className="min-h-screen bg-cream flex items-center justify-center">
		<div className="text-center">
			<div className="animate-spin rounded-full h-16 w-16 border-b-2 border-magenta mx-auto mb-4"></div>
			<p className="text-secondary-400">Loading product...</p>
		</div>
	</div>
);

// Page Error Component
const PageError = ({ error }: { error: any }) => (
	<div className="min-h-screen bg-cream flex items-center justify-center">
		<div className="text-center max-w-md mx-auto px-4">
			<div className="w-16 h-16 mx-auto mb-4 text-magenta">
				<svg fill="currentColor" viewBox="0 0 20 20">
					<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
				</svg>
			</div>
			<h2 className="font-display text-xl text-ink mb-2">
				Product Not Found
			</h2>
			<p className="text-secondary-400 mb-4">
				The product you're looking for doesn't exist or has been removed.
			</p>
			<button
				onClick={() => window.location.href = '/'}
				className="px-6 py-2.5 bg-magenta text-white rounded-full font-bold hover:bg-primary-600 transition-colors"
			>
				Go to Homepage
			</button>
		</div>
	</div>
);

// SEO Meta Component
const ProductMeta = ({ product }: { product: any }) => {
	// This would typically be handled by Next.js Head or similar
	// For now, we'll just return null as meta tags are usually handled at the page level
	return null;
};

// Main Single Product Page Component
const SingleProductPage = ({
	product,
	// Merchant product.main options (gallery side, zoomEffect, show/hide rows).
	// Dropping them here silently disables every one of those toggles —
	// including `zoomEffect: "off"` — on the product page.
	productSettings,
	selectedSku,
	quantity,
	selectedAttributes,
	prices,
	isOutOfStock,
	isPreOrder,
	isLoading,
	cartLoading,
	error,
	sectionClasses,
	onAddToCart,
	onBuyNow,
	onAttributeSelect,
	onQuantityChange,
	onImageClick,
	onShare,
	onNotifyMe,
	themeSlug,
}: SingleProductPageProps) => {
	// Show loading state
	if (isLoading && !product) {
		return <PageLoading />;
	}

	// Show error state
	if (error) {
		return <PageError error={error} />;
	}

	// Show not found if no product
	if (!product) {
		return <PageError error="Product not found" />;
	}

	return (
		<div className={sectionClasses}>
			{/* SEO Meta Tags */}
			<ProductMeta product={product} />

			{/* Product Top Section */}
			{!product.displayOnly && (
				<ProductTopContainer
					themeSlug={themeSlug}
					product={product}
					productSettings={productSettings}
					selectedSku={selectedSku}
					quantity={quantity}
					selectedAttributes={selectedAttributes}
					isOutOfStock={isOutOfStock}
					isPreOrder={isPreOrder}
					cartLoading={cartLoading}
					prices={prices}
					onAddToCart={onAddToCart}
					onBuyNow={onBuyNow}
					onAttributeSelect={onAttributeSelect}
					onQuantityChange={onQuantityChange}
					onImageClick={onImageClick}
					onShare={onShare}
					onNotifyMe={onNotifyMe}
				/>
			)}

			{/* Product Description Section */}
			<ProductDescriptionContainer
				themeSlug={themeSlug}
				product={product}
			/>
		</div>
	);
};

export default SingleProductPage;