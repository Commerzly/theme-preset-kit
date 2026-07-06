// =============================================================================
// POPULAR PRODUCTS PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	ProductRowSkeleton,
	ProductCardContainer,
	placeholderImage,
	getS3ImageUrl,
	WidgetSettings,
	FeaturedImageUrl,
	PopularProductsProps,
	ProductItemV2,
	Image,
} from "../imports";

// Featured Image Component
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
			}`}>
			<Image
				src={imageUrl}
				alt="banner"
				layout="fill"
				objectFit="cover"
				style={{
					aspectRatio: 310 / 790,
					objectFit: "cover",
				}}
				unoptimized={true}
				className="w-full h-full"
			/>
		</button>
	);
};

// Products Grid Component
const ProductsGrid = ({
	products,
	settings,
	onProductClick,
}: {
	products: ProductItemV2[];
	settings: WidgetSettings;
	onProductClick: (product: ProductItemV2) => void;
}) => (
	<div className="grid grid-cols-2 md:grid-cols-4 gap-2">
		{products?.slice(0, 8).map((product, i) => (
			<ProductCardContainer
				key={i}
				version="v2"
				productV2={product}
				type="lg"
				settings={settings}
			/>
		))}
	</div>
);

// Loading Component
const PopularProductsLoading = () => (
	<div className="container mx-auto px-4">
		<ProductRowSkeleton />
		<div className="mb-4" />
		<ProductRowSkeleton />
	</div>
);

// Error Component
const PopularProductsError = ({ error }: { error: any }) => (
	<div className="container mx-auto px-4">
		<div className="text-center py-8">
			<p className="text-red-600 mb-4">Failed to load popular products</p>
			<button
				onClick={() => window.location.reload()}
				className="bg-magenta text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-600 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Main PopularProducts Component
const PopularProducts = ({
	products,
	loading,
	error,
	featuredImage,
	featuredImageUrl,
	direction,
	layoutClasses,
	imageContainerClasses,
	productsContainerClasses,
	sectionClasses,
	settings,
	onFeaturedImageClick,
	onProductClick,
}: PopularProductsProps) => {
	// Show loading state
	if (loading && products.length === 0) {
		return (
			<div className={sectionClasses}>
				<PopularProductsLoading />
			</div>
		);
	}

	// Show error state
	if (error && !loading) {
		return (
			<div className={sectionClasses}>
				<PopularProductsError error={error} />
			</div>
		);
	}

	// No products found
	if (!products?.length && !loading) {
		return null;
	}

	return (
		<div className={sectionClasses}>
			<div className="container mx-auto">
				{loading && (
					<>
						<ProductRowSkeleton />
						<div className="mb-4" />
						<ProductRowSkeleton />
					</>
				)}

				<div className={layoutClasses}>
					{/* Featured Image Section */}
					<div className={imageContainerClasses}>
						<FeaturedImage
							featuredImage={featuredImage}
							featuredImageUrl={featuredImageUrl}
							onFeaturedImageClick={onFeaturedImageClick}
						/>
					</div>

					{/* Products Grid Section */}
					<div className={productsContainerClasses}>
						<ProductsGrid
							products={products}
							settings={settings}
							onProductClick={onProductClick}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PopularProducts;
