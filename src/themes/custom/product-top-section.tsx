// =============================================================================
// PRODUCT TOP SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Image from "next/image";
import { getS3ImageUrl } from "@/lib/utils";
import { placeholderImage } from "@/lib/constant";
import { ProductTopSectionProps } from "@/types/single-prodduct";
import { ProductDetailsSkus } from "@/types/product";
import AnimatedButton from "@/components/ui/AnimatedButton";

// Breadcrumb Component
const Breadcrumb = ({ items }: { items: Array<{ name: string; link: string }> }) => (
	<nav className="flex items-center space-x-1 text-sm text-gray-500 mb-4">
		{items.map((item, index) => (
			<div key={index} className="flex items-center">
				{index > 0 && <span className="mx-2">/</span>}
				{index === items.length - 1 ? (
					<span className="text-gray-900 font-medium">{item.name}</span>
				) : (
					<a 
						href={item.link}
						className="hover:text-blue-600 transition-colors"
					>
						{item.name}
					</a>
				)}
			</div>
		))}
	</nav>
);

// Image Gallery Component
const ImageGallery = ({
	images,
	activeImageIndex,
	activeImage,
	product,
	containerHeight,
	onImageSelect,
	onMouseMove,
	onMouseEnter,
	onMouseLeave,
	containerRef
}: {
	images: string[];
	activeImageIndex: number;
	activeImage: string;
	product: any;
	containerHeight: number;
	onImageSelect: (index: number) => void;
	onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
	onMouseEnter: () => void;
	onMouseLeave: () => void;
	containerRef: React.RefObject<HTMLDivElement>;
}) => (
	<div className="flex md:flex-row flex-col gap-4">
		{/* Thumbnail Images */}
		<div className="md:w-20 w-full">
			<div className="md:flex-col flex gap-2 md:h-full overflow-auto">
				{images.map((image, index) => (
					<button
						key={index}
						onClick={() => onImageSelect(index)}
						className={`
							flex-shrink-0 w-16 h-16 md:w-20 md:h-20 border-2 rounded-lg overflow-hidden
							${activeImageIndex === index ? 'border-blue-500' : 'border-gray-200'}
							hover:border-blue-300 transition-colors
						`}
					>
						<Image
							src={getS3ImageUrl(image) || placeholderImage}
							alt={`Product ${index + 1}`}
							width={80}
							height={80}
							className="w-full h-full object-cover"
							unoptimized
						/>
					</button>
				))}
			</div>
		</div>

		{/* Main Image */}
		<div className="flex-1">
			<div
				ref={containerRef}
				className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-zoom-in"
				onMouseMove={onMouseMove}
				onMouseEnter={onMouseEnter}
				onMouseLeave={onMouseLeave}
			>
				<Image
					src={getS3ImageUrl(activeImage) || placeholderImage}
					alt={product.name}
					fill
					className="object-cover"
					unoptimized
				/>
			</div>
		</div>
	</div>
);

// Price Display Component
const PriceDisplay = ({ prices }: { prices: { price: number; previousPrice: number } }) => (
	<div className="flex items-center gap-3 mb-4">
		<span className="text-3xl font-bold text-gray-900">
			৳{prices.price.toLocaleString()}
		</span>
		{prices.previousPrice > prices.price && (
			<span className="text-xl text-gray-500 line-through">
				৳{prices.previousPrice.toLocaleString()}
			</span>
		)}
	</div>
);

// Attribute Selection Component
const AttributeSelection = ({
	attributes,
	selectedAttributes,
	invalidOptions,
	onAttributeSelect
}: {
	attributes: any[];
	selectedAttributes: string[];
	invalidOptions: number[][];
	onAttributeSelect: (index: number, value: string) => void;
}) => (
	<div className="space-y-4">
		{attributes.map((attr, index) => (
			<div key={index} className="space-y-2">
				<p className="font-medium text-gray-900">{attr.key}:</p>
				<div className="flex flex-wrap gap-2">
					{attr.options.map((option: string, optionIndex: number) => {
						const isSelected = selectedAttributes[index] === option;
						const isDisabled = invalidOptions[index]?.includes(optionIndex);
						const isImage = attr.types?.[optionIndex] === "image";
						const isColor = attr.types?.[optionIndex] === "code";

						return (
							<button
								key={optionIndex}
								onClick={() => !isDisabled && onAttributeSelect(index, option)}
								disabled={isDisabled}
								className={`
									inline-flex items-center justify-center min-w-[40px] h-10 px-3 border rounded-lg
									transition-all duration-200 text-sm font-medium
									${isSelected 
										? 'border-blue-500 bg-blue-50 text-blue-700' 
										: 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
									}
									${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
								`}
								title={option}
							>
								{isImage ? (
									<Image
										src={getS3ImageUrl(attr.colors[optionIndex])}
										alt={option}
										width={30}
										height={30}
										className="rounded-full object-cover"
										unoptimized
									/>
								) : isColor ? (
									<div
										className="w-6 h-6 rounded-full border border-gray-300"
										style={{ backgroundColor: attr.colors[optionIndex] }}
									/>
								) : (
									<span>{option}</span>
								)}
							</button>
						);
					})}
				</div>
			</div>
		))}
	</div>
);

// Quantity Selector Component
const QuantitySelector = ({
	quantity,
	maxQuantity,
	onQuantityChange
}: {
	quantity: number;
	maxQuantity?: number;
	onQuantityChange: (quantity: number) => void;
}) => (
	<div className="flex items-center space-x-3">
		<span className="font-medium text-gray-900">Quantity:</span>
		<div className="flex items-center border border-gray-300 rounded-lg">
			<button
				onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
				className="px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors"
			>
				−
			</button>
			<span className="px-4 py-2 border-x border-gray-300 font-medium">
				{quantity}
			</span>
			<button
				onClick={() => onQuantityChange(quantity + 1)}
				disabled={maxQuantity ? quantity >= maxQuantity : false}
				className="px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50"
			>
				+
			</button>
		</div>
		{maxQuantity && (
			<span className="text-sm text-gray-500">
				{maxQuantity} available
			</span>
		)}
	</div>
);

// Action Buttons Component
const ActionButtons = ({
	isOutOfStock,
	isPreOrder,
	cartLoading,
	showVariationError,
	attributeSelectMessage,
	onAddToCart,
	onBuyNow,
	onNotifyMe
}: {
	isOutOfStock: boolean;
	isPreOrder: boolean;
	cartLoading: boolean;
	showVariationError: boolean;
	attributeSelectMessage: string;
	onAddToCart: () => void;
	onBuyNow: () => void;
	onNotifyMe: (data: any) => void;
}) => {
	if (showVariationError) {
		return (
			<button
				disabled
				className="w-full py-3 px-6 bg-gray-300 text-gray-600 rounded-lg font-medium cursor-not-allowed"
			>
				{attributeSelectMessage}
			</button>
		);
	}

	if (isOutOfStock) {
		return (
			<div className="space-y-3">
				<button
					disabled
					className="w-full py-3 px-6 bg-gray-300 text-gray-600 rounded-lg font-medium cursor-not-allowed"
				>
					Out of Stock
				</button>
				<button
					onClick={() => onNotifyMe({})}
					className="w-full py-3 px-6 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
				>
					Notify Me
				</button>
			</div>
		);
	}

	if (isPreOrder) {
		return (
			<button
				onClick={onBuyNow}
				disabled={cartLoading}
				className="w-full py-3 px-6 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50"
			>
				{cartLoading ? "Processing..." : "Pre Order"}
			</button>
		);
	}

	return (
		<div className="grid grid-cols-2 gap-3">
			<AnimatedButton
				onClick={onAddToCart}
				disabled={cartLoading}
				className="py-3 px-6 border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-50"
				btnType="primary"
				isAddToCart={true}
			>
				{cartLoading ? "Adding..." : "Add to Cart"}
			</AnimatedButton>
			<AnimatedButton
				onClick={onBuyNow}
				disabled={cartLoading}
				className="py-3 px-6"
				btnType="secondary"
			>
				{cartLoading ? "Processing..." : "Buy Now"}
			</AnimatedButton>
		</div>
	);
};

// Main Product Top Section Component
const ProductTopSection = ({
	product,
	selectedSku,
	quantity,
	selectedAttributes,
	attributes,
	images,
	activeImage,
	activeImageIndex,
	breadcrumb,
	prices,
	isOutOfStock,
	isPreOrder,
	cartLoading,
	showZoom,
	showVariationError,
	containerHeight,
	hoverPos,
	invalidOptions,
	existsInCart,
	attributeSelectMessage,
	sectionClasses,
	containerRef,
	onAddToCart,
	onBuyNow,
	onAttributeSelect,
	onQuantityChange,
	onImageSelect,
	onMouseMove,
	onMouseEnter,
	onMouseLeave,
	onShare,
	onNotifyMe,
}: ProductTopSectionProps) => {
	return (
		<div className={sectionClasses}>
			<div className="container mx-auto px-4 py-6">
				<Breadcrumb items={breadcrumb} />
				
				<div className="grid lg:grid-cols-2 gap-8">
					{/* Left Column - Images */}
					<div className="space-y-4">
						<ImageGallery
							images={images}
							activeImageIndex={activeImageIndex}
							activeImage={activeImage}
							product={product}
							containerHeight={containerHeight}
							onImageSelect={onImageSelect}
							onMouseMove={onMouseMove}
							onMouseEnter={onMouseEnter}
							onMouseLeave={onMouseLeave}
							containerRef={containerRef}
						/>
						
						{/* Zoom Preview */}
						{showZoom && (
							<div
								className="hidden lg:block absolute right-0 top-0 w-96 h-96 border border-gray-300 rounded-lg overflow-hidden bg-white shadow-lg z-10"
								style={{ height: `${containerHeight}px` }}
							>
								<Image
									src={getS3ImageUrl(activeImage) || placeholderImage}
									alt={product.name}
									fill
									className="object-cover scale-150"
									style={{
										transformOrigin: `${hoverPos.x}% ${hoverPos.y}%`,
									}}
									unoptimized
								/>
							</div>
						)}
					</div>

					{/* Right Column - Product Details */}
					<div className="space-y-6">
						{/* Brand */}
						{product.brand?.logo && (
							<div>
								<Image
									src={getS3ImageUrl(product.brand.logo)}
									alt={product.brand.name}
									width={80}
									height={40}
									className="object-contain max-h-10"
									unoptimized
								/>
							</div>
						)}

						{/* Product Name and Share */}
						<div className="flex justify-between items-start gap-4">
							<h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
								{product.name}
							</h1>
							<button
								onClick={onShare}
								className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
							>
								<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
									<path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
								</svg>
							</button>
						</div>

						{/* Rating */}
						{product.review?.totalReview && product.review.totalReview > 0 ? (
							<div className="flex items-center gap-2">
								<div className="flex items-center">
									{[...Array(5)].map((_, i) => (
										<svg
											key={i}
											className={`w-4 h-4 ${
												i < Math.floor(product.review?.avgRating || 0)
													? 'text-yellow-400'
													: 'text-gray-300'
											}`}
											fill="currentColor"
											viewBox="0 0 20 20"
										>
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
										</svg>
									))}
								</div>
								<span className="text-sm text-gray-600">
									({product.review.totalReview} reviews)
								</span>
							</div>
						) : (
							<p className="text-sm text-gray-500">No reviews yet</p>
						)}

						{/* Price */}
						<PriceDisplay prices={prices} />

						{/* Short Description */}
						<div
							className="text-gray-600 prose prose-sm max-w-none"
							dangerouslySetInnerHTML={{ __html: product.shortDescription }}
						/>

						{/* Attributes */}
						{attributes.length > 0 && (
							<AttributeSelection
								attributes={attributes}
								selectedAttributes={selectedAttributes}
								invalidOptions={invalidOptions}
								onAttributeSelect={onAttributeSelect}
							/>
						)}

						{/* Selected SKU Info */}
						{selectedSku && !isOutOfStock && (
							<div className="space-y-3">
								<QuantitySelector
									quantity={quantity}
									maxQuantity={selectedSku.stockQuantity}
									onQuantityChange={onQuantityChange}
								/>
								
								{selectedSku.stockQuantity > 0 && (
									<p className="text-sm text-gray-600">
										<span className="font-medium">Stock:</span> {selectedSku.stockQuantity} available
									</p>
								)}
							</div>
						)}

						{/* Warranty */}
						{product.warranty && (
							<div className="p-3 bg-gray-50 rounded-lg">
								<p className="text-sm text-gray-700">
									<span className="font-medium">Warranty:</span> {product.warranty}
								</p>
							</div>
						)}

						{/* Action Buttons */}
						<ActionButtons
							isOutOfStock={isOutOfStock}
							isPreOrder={isPreOrder}
							cartLoading={cartLoading}
							showVariationError={showVariationError}
							attributeSelectMessage={attributeSelectMessage}
							onAddToCart={onAddToCart}
							onBuyNow={onBuyNow}
							onNotifyMe={onNotifyMe}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductTopSection;