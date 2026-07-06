// =============================================================================
// SINGLE PRODUCT WIDGET PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	placeholderImage,
	getS3ImageUrl,
	getImageArray,
	SingleProductWidgetProps,
	ProductItemV2,
	Image,
	AnimatedButton,
	Carousel,
	useWindowSize,
} from "../imports";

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
	const imageUrl = getS3ImageUrl(product.thumbnail, "MEDIA") || placeholderImage;

	return (
		<div className="flex-1 max-w-lg">
			<button
				onClick={() => onProductClick(product)}
				className="block w-full relative aspect-[3/4] overflow-hidden rounded-xl border-2 border-ink bg-cream">
				<Image
					src={imageUrl}
					alt={product.name}
					fill
					className="object-cover hover:scale-105 transition-transform duration-300"
					style={{
						objectFit: settings.objectFit || "contain",
					}}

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
				<h3 className="font-display text-2xl md:text-3xl text-ink hover:text-magenta transition-colors">
					{product.name}
				</h3>
			</button>
		)}

		{settings.showPrice && (
			<div className="flex items-center gap-3">
				<span className="font-display text-3xl text-magenta">
					${product.price}
				</span>
			</div>
		)}

		{settings.customText && (
			<p className="text-sm md:text-base text-secondary-400">{settings.customText}</p>
		)}

		{settings.showDescription && (
			<div className="prose prose-sm max-w-none">
				<p className="text-secondary-400 leading-relaxed">
					{product.name}
				</p>
			</div>
		)}

		{settings.showButton && (
			<div className="flex gap-3 pt-4">
				<AnimatedButton
					onClick={() => onAddToCart(product)}
					className="flex-1 py-3 rounded-full font-bold"
					btnType="primary"
					isAddToCart={true}>
					Add to Cart
				</AnimatedButton>
				<AnimatedButton
					onClick={() => onBuyNow(product)}
					className="flex-1 py-3 rounded-full font-bold"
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
			<div className="aspect-[3/4] bg-secondary-200 animate-pulse rounded-xl"></div>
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
				className="bg-magenta text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-600 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Thumbnail Carousel Component
const ThumbnailCarousel = ({
	products,
	activeIndex,
	onProductSelect,
	carouselOptions,
	windowWidth,
}: {
	products: ProductItemV2[];
	activeIndex: number;
	onProductSelect: (index: number) => void;
	carouselOptions: any;
	windowWidth: number;
}) => {
	if (!products || products.length <= 1) return null;

	return (
		<div className="w-full mt-8 container">
			<Carousel
				options={carouselOptions}
				windowWidth={windowWidth}
			>
				{products.map((product, index) => {
					const images = getImageArray(product.thumbnail);
					const imageUrl = images[0]
						? getS3ImageUrl(images[0], "MEDIA")
						: placeholderImage;

					return (
						<button
							key={index}
							onClick={() => onProductSelect(index)}
							className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
								index === activeIndex
									? "border-magenta ring-1 ring-magenta/30"
									: "border-ink/20 hover:border-ink"
							}`}
						>
							<Image
								src={imageUrl}
								alt={product.name}
								fill
								className="object-contain p-1"

							/>
						</button>
					);
				})}
			</Carousel>
		</div>
	);
};

// Main SingleProductWidget Component
const SingleProductWidget = ({
	product,
	products,
	loading,
	error,
	activeIndex,
	layoutClasses,
	sectionClasses,
	settings,
	carouselOptions,
	onProductClick,
	onAddToCart,
	onBuyNow,
	onProductSelect,
}: SingleProductWidgetProps) => {
	const { width: windowWidth } = useWindowSize();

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

			{settings.enableSlider && (
				<ThumbnailCarousel
					products={products}
					activeIndex={activeIndex}
					onProductSelect={onProductSelect}
					carouselOptions={carouselOptions}
					windowWidth={windowWidth}
				/>
			)}
		</div>
	);
};

export default SingleProductWidget;
