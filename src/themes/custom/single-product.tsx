// =============================================================================
// SINGLE PRODUCT SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Carousel from "@/components/embla-carousel";
import { useProductData } from "@/hooks/useProductData";
import { getS3ImageUrl } from "@/lib/utils";
import {
	ProductContentProps,
	ProductImageGalleryProps,
	SingleProductCardProps,
	SingleProductSectionProps,
} from "@/types/single-prodduct";
import Image from "next/image";
import AnimatedButton from "@/components/ui/AnimatedButton";

// Card Price Tag Component (reuse from previous implementation)
const CardPriceTag = ({
	price,
	previousPrice,
	className = "",
}: {
	price: number;
	previousPrice?: number;
	className?: string;
}) => {
	const { numberWithCommas } = useProductData();

	return (
		<div className={`flex items-center gap-x-2 flex-wrap ${className}`}>
			<span className="text-lg md:text-xl font-bold text-blue-600">
				Tk. {numberWithCommas(price)}
			</span>

			{!!previousPrice && previousPrice > price && (
				<span className="text-sm md:text-base text-gray-500 relative">
					<span className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-500"></span>
					Tk. {numberWithCommas(previousPrice)}
				</span>
			)}
		</div>
	);
};

// Rating Stars Component (reuse from previous implementation)
const RatingStars = ({
	rating,
	className = "",
}: {
	rating?: number;
	className?: string;
}) => {
	if (!rating) return null;

	return (
		<div className={`flex items-center gap-1 ${className}`}>
			{[1, 2, 3, 4, 5].map((star) => (
				<svg
					key={star}
					className={`w-4 h-4 ${
						star <= rating ? "text-yellow-400" : "text-gray-300"
					} fill-current`}
					viewBox="0 0 20 20">
					<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
				</svg>
			))}
		</div>
	);
};

// Product Image Gallery Component
const ProductImageGallery = ({
	images,
	productName,
	selectedImageIndex,
	onImageSelect,
}: ProductImageGalleryProps) => {
	const mainImage = images[selectedImageIndex] || images[0];
	const thumbnails = images.slice(0, 3); // Show up to 3 thumbnails

	return (
		<div className="flex flex-row-reverse justify-end lg:grid lg:grid-cols-4 gap-4 mb-6 lg:mb-0">
			{/* Thumbnail Changer */}
			{images.length > 1 && (
				<div className="grid grid-rows-3 gap-4">
					{thumbnails.map((image, index) => (
						<button
							key={index}
							onClick={() => onImageSelect(index)}
							className={`cursor-pointer relative w-full h-full bg-white border-2 transition-colors ${
								selectedImageIndex === index
									? "border-blue-500"
									: "border-gray-200"
							}`}>
							<Image
								src={getS3ImageUrl(image)}
								alt={`${productName} ${index + 1}`}
								width={80}
								height={80}
								className="object-contain w-full h-full"
								unoptimized={true}
							/>
						</button>
					))}
				</div>
			)}

			{/* Main Image */}
			<div className="relative lg:col-span-3 bg-white">
				<Image
					src={getS3ImageUrl(mainImage)}
					alt={productName}
					width={300}
					height={300}
					className="object-contain w-full h-full"
					unoptimized={true}
				/>
			</div>
		</div>
	);
};

// Product Content Component
const ProductContent = ({
	product,
	onAddToCart,
	onQuickView,
}: ProductContentProps) => (
	<div className="grid grid-cols-1 lg:block lg:pl-4">
		{/* Price */}
		<CardPriceTag
			price={product.finalPrice}
			previousPrice={
				product.hasDiscount ? product.originalPrice : undefined
			}
			className="row-start-5 lg:row-auto mb-4"
		/>

		{/* Title */}
		<h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-3">
			{product.formattedName}
		</h2>

		{/* Rating and Stock Row */}
		<div className="flex justify-between lg:block pt-1 mb-4">
			<RatingStars rating={product.rating} className="mb-2 lg:mb-0" />
			<p className="text-blue-600 py-2 pb-3 font-medium">In Stock</p>
		</div>

		{/* Progress Loader (hidden on mobile) */}
		<div className="w-full mb-4 overflow-hidden rounded-full hidden lg:block">
			<div className="w-full h-2 bg-blue-600 rounded-full"></div>
		</div>

		{/* Action Buttons */}
		<div className="flex gap-3 mt-4">
			<AnimatedButton
				onClick={() => onAddToCart(product)}
				className="px-6"
				btnType="primary"
				isAddToCart={true}>
				Add to Cart
			</AnimatedButton>
			<button
				onClick={() => onQuickView(product)}
				className="border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-6 py-2 rounded-lg font-medium transition-colors">
				Quick View
			</button>
		</div>
	</div>
);

// Single Product Card Component
const SingleProductCard = ({
	product,
	selectedImageIndex,
	onImageSelect,
	onProductClick,
	onAddToCart,
	onQuickView,
}: SingleProductCardProps) => (
	<div className="bg-blue-50 flex flex-col lg:items-center lg:flex-row p-6 md:p-12 lg:p-14">
		{/* Product Images */}
		<div className="flex-shrink-0">
			<ProductImageGallery
				images={product.images}
				productName={product.formattedName}
				selectedImageIndex={selectedImageIndex}
				onImageSelect={onImageSelect}
			/>
		</div>

		{/* Product Content */}
		<div className="flex-1">
			<ProductContent
				product={product}
				onAddToCart={onAddToCart}
				onQuickView={onQuickView}
			/>
		</div>
	</div>
);

// Loading Component
const SingleProductLoading = () => (
	<div className="py-4">
		<div className="container mx-auto px-4">
			<div className="bg-blue-50 flex flex-col lg:flex-row p-6 md:p-12 lg:p-14 animate-pulse">
				<div className="flex flex-row-reverse justify-end lg:grid lg:grid-cols-4 gap-4 mb-6 lg:mb-0">
					<div className="grid grid-rows-3 gap-4">
						{[1, 2, 3].map((i) => (
							<div
								key={i}
								className="w-20 h-20 bg-gray-200 rounded"></div>
						))}
					</div>
					<div className="lg:col-span-3 bg-gray-200 aspect-square rounded"></div>
				</div>
				<div className="lg:pl-4 flex-1">
					<div className="h-8 bg-gray-200 rounded mb-4"></div>
					<div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
					<div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
					<div className="flex gap-3">
						<div className="h-10 bg-gray-200 rounded w-24"></div>
						<div className="h-10 bg-gray-200 rounded w-24"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
);

// Main SingleProductSection Component
const SingleProductSection = ({
	products,
	currentSlide,
	selectedImageIndex,
	sectionClasses,
	carouselOptions,
	windowWidth,
	onSlideChange,
	onImageSelect,
	onProductClick,
	onAddToCart,
	onQuickView,
}: SingleProductSectionProps) => {
	// Show loading if no products
	if (!products.length) {
		return <SingleProductLoading />;
	}

	return (
		<div className={sectionClasses}>
			<div className="container mx-auto px-4">
				<div className="pb-10">
					{products.length === 1 ? (
						// Single product - no carousel needed
						<SingleProductCard
							product={products[0]}
							selectedImageIndex={selectedImageIndex}
							onImageSelect={onImageSelect}
							onProductClick={onProductClick}
							onAddToCart={onAddToCart}
							onQuickView={onQuickView}
						/>
					) : (
						// Multiple products - use carousel
						<Carousel
							options={carouselOptions}
							windowWidth={windowWidth}
							className="single-product-carousel">
							{products.map((product, index) => (
								<SingleProductCard
									key={product.id}
									product={product}
									selectedImageIndex={
										currentSlide === index
											? selectedImageIndex
											: 0
									}
									onImageSelect={onImageSelect}
									onProductClick={onProductClick}
									onAddToCart={onAddToCart}
									onQuickView={onQuickView}
								/>
							))}
						</Carousel>
					)}
				</div>
			</div>
		</div>
	);
};

export default SingleProductSection;
