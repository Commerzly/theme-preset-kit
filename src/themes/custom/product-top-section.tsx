// =============================================================================
// PRODUCT TOP SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// Inspired by SaaS Frontend design
// =============================================================================

"use client";

import {
	Image,
	getS3ImageUrl,
	placeholderImage,
	ProductTopSectionProps,
	ProductDetailsSkus,
	useFormatters,
	AnimatedButton,
	ProductZoomLens,
	ProductZoomPane,
	type ProductZoomApi,
	sanitizeHtml} from "../imports";
import { useState, lazy, Suspense, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

// Import CSS (these will be bundled and optimized by Next.js)
import "swiper/css";
import "swiper/css/navigation";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

// Lazy load ReactPlayer for better performance
const ReactPlayer = lazy(() => import("react-player"));

interface ExtendedProductDetails {
	videoUrl?: string;
	warranty?: string;
	warrantyType?: string;
	review?: {
		avgRating?: number;
		totalReview?: number;
	};
	brand?: {
		logo?: string;
		name?: string;
		slug?: string;
	};
	categories?: Array<{
		name: string;
		slug: string;
	}>;
	name: string;
	slug: string;
	shortDescription: string;
	thumbnail: string;
}

// Play Icon SVG Component
const PlayIcon = ({ className = "w-16 h-16" }: { className?: string }) => (
	<svg className={`${className} text-white drop-shadow-lg`} viewBox="0 0 24 24" fill="currentColor">
		<path d="M8 5v14l11-7z" />
	</svg>
);

// Custom Arrow Button Component
const ArrowButton = ({ type, onClick, disabled }: { type: "left" | "right", onClick?: () => void, disabled?: boolean }) => (
	<button
		onClick={onClick}
		disabled={disabled}
		className={`
			absolute top-1/2 -translate-y-1/2 z-10 transition-transform disabled:scale-0
			${type === "left" ? "left-0" : "right-0"}
			w-8 h-8 flex items-center justify-center bg-white border-2 border-ink rounded-full hover:bg-ink hover:text-white disabled:opacity-0
		`}
	>
		<svg
			className="w-4 h-4 text-current"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			{type === "left" ? (
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
			) : (
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
			)}
		</svg>
	</button>
);

// Breadcrumb Component
const Breadcrumb = ({ items }: { items: Array<{ name: string; link: string }> }) => (
	<nav className="flex items-center space-x-2 text-sm text-secondary-400 font-medium mb-6">
		{items.map((item, index) => (
			<div key={index} className="flex items-center">
				{index > 0 && <span className="mx-2 text-secondary-300">/</span>}
				{index === items.length - 1 ? (
					<span className="text-ink font-semibold">{item.name}</span>
				) : (
					<a href={item.link} className="hover:text-magenta transition-colors">
						{item.name}
					</a>
				)}
			</div>
		))}
	</nav>
);

// Image Gallery Component with Swiper Thumbnails
const ImageGallery = ({
	zoom,
	product,
	images,
	activeImageIndex,
	activeImage,
	setActiveImageIndex,
	containerHeight,
	setMainImage,
	onImageSelect,
	onMouseMove,
	onMouseEnter,
	onMouseLeave,
	containerRef,
	zoomEnabled = true,
	galleryRight = false,
}: {
	zoom: ProductZoomApi;
	product: ExtendedProductDetails;
	images: string[];
	activeImageIndex: number;
	activeImage: string;
	setActiveImageIndex: (index: number) => void;
	containerHeight: number;
	setMainImage: (image: string) => void;
	onImageSelect: (index: number) => void;
	onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
	onMouseEnter: (e?: React.MouseEvent<HTMLDivElement>) => void;
	onMouseLeave: () => void;
	containerRef: React.RefObject<HTMLDivElement>;
	zoomEnabled?: boolean;
	galleryRight?: boolean;
}) => {
	const [lightboxOpen, setLightboxOpen] = useState(false);
	const [lightboxIndex, setLightboxIndex] = useState(0);
	const [videoBoxOpen, setVideoBoxOpen] = useState(false);

	const handleImageClick = () => {
		setLightboxIndex(activeImageIndex);
		setLightboxOpen(true);
	};

	const imageGallerySlides = images.map((image) => ({
		src: getS3ImageUrl(image) || placeholderImage,
	}));

	const hasVideo = !!product.videoUrl;

	return (
		<div className="flex flex-col gap-4 w-full">
			{/* Main Image */}
			<div className="flex-1 relative">
				{hasVideo && activeImageIndex === 0 ? (
					<div
						className="relative aspect-[3/4] bg-cream rounded-xl border-2 border-ink overflow-hidden cursor-pointer"
						ref={containerRef}
						onClick={() => setVideoBoxOpen(true)}
					>
						<Image
							src={getS3ImageUrl(activeImage) || placeholderImage}
							alt={product.name}
							fill
							className="object-cover"

						/>
						<div className="absolute inset-0 bg-black/30 flex items-center justify-center">
							<PlayIcon />
						</div>
					</div>
				) : (
					<div
						ref={containerRef}
						className={`relative aspect-[3/4] bg-cream rounded-xl border-2 border-ink overflow-hidden ${zoomEnabled ? "cursor-zoom-in" : "cursor-pointer"}`}
						onMouseMove={onMouseMove}
						onMouseEnter={onMouseEnter}
						onMouseLeave={onMouseLeave}
						onClick={handleImageClick}
					>
						<Image
							src={getS3ImageUrl(activeImage) || placeholderImage}
							alt={product.name}
							fill
							className="object-cover"

						/>
						{/* Affordance: marks the region the pane is showing. */}
						{zoomEnabled && (
							<ProductZoomLens
								zoom={zoom}
								className="pointer-events-none rounded-md bg-white/20 shadow-[0_0_0_1px_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(255,255,255,0.9)]"
							/>
						)}
					</div>
				)}

				{/* Zoom Preview — the pane is a true lens: the shared engine sizes a
				    W·Z x H·Z plane and slides it so the point under the cursor sits
				    at the pane's centre. Chrome (border/shadow) stays here.
				    It sits BESIDE the well: `right-0 w-[80%]` resolves against the
				    well itself, so the pane landed ON the product image and covered
				    80% of what the shopper was trying to look at. Flip flank when
				    the merchant moves the gallery right, or it runs off-viewport. */}
				{zoomEnabled && !(hasVideo && activeImageIndex === 0) && (
					<ProductZoomPane
						zoom={zoom}
						src={getS3ImageUrl(activeImage) || placeholderImage}
						alt={product.name}
						className={`hidden lg:block absolute top-0 w-[35vw] h-[60vh] overflow-hidden shadow-lg z-50 bg-white border border-gray-200 ${
							galleryRight ? "right-full mr-4" : "left-full ml-4"
						}`}
						style={{ height: `${containerHeight}px` }}
					/>
				)}

				{/* Lightbox */}
				<Lightbox
					open={lightboxOpen}
					close={() => setLightboxOpen(false)}
					slides={imageGallerySlides}
					index={lightboxIndex}
					plugins={[Thumbnails, Zoom, Fullscreen]}
				/>

				{/* Video Modal */}
				{videoBoxOpen && product.videoUrl && (
					<div
						className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center"
						onClick={() => setVideoBoxOpen(false)}
					>
						<div
							className="relative w-full max-w-[840px] aspect-video mx-4"
							onClick={(e) => e.stopPropagation()}
						>
							<button
								onClick={() => setVideoBoxOpen(false)}
								className="absolute -top-10 right-0 text-white text-3xl z-10 hover:text-gray-300 cursor-pointer"
							>
								&#10005;
							</button>
							<Suspense
								fallback={
									<div className="w-full h-full bg-gray-900 rounded-lg flex items-center justify-center">
										<div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
									</div>
								}
							>
								<ReactPlayer
									src={product.videoUrl}
									playing={true}
									loop={true}
									muted={false}
									controls={true}
									width="100%"
									height="100%"
								/>
							</Suspense>
						</div>
					</div>
				)}
			</div>

			{/* Thumbnail Images Swiper */}
			<div className="w-full relative">
				<ArrowButton type="left" />
				<ArrowButton type="right" />

				<Swiper
					spaceBetween={4}
					slidesPerView={4}
					slidesPerGroup={1}
					modules={[Navigation]}
					className="h-auto"
					direction="horizontal"
				>
					{hasVideo && (
						<SwiperSlide>
							<div className="relative aspect-square">
								<Image
									src={getS3ImageUrl(activeImage) || placeholderImage}
									alt={product.name}
									fill
									className="border-2 object-cover transition-all rounded"
									style={{
										aspectRatio: "1",
										objectFit: "cover",
										border: activeImageIndex === 0
											? "2px solid #d6006e"
											: "2px solid rgba(25, 16, 22, 0.2)",
									}}

								/>
								<div
									className="absolute inset-0 bg-black/60 flex items-center justify-center cursor-pointer"
									onClick={() => {
										setActiveImageIndex(0);
										setMainImage("");
									}}
								>
									<PlayIcon className="w-8 h-8" />
								</div>
							</div>
						</SwiperSlide>
					)}
					{images.map((image, i) => (
						<SwiperSlide key={i}>
							<Image
								src={getS3ImageUrl(image) || placeholderImage}
								alt={`${product.name} ${i + 1}`}
								fill
								className="border-2 object-contain transition-all rounded cursor-pointer"
								style={{
									aspectRatio: "1",
									objectFit: "contain",
									border: activeImageIndex === i
										? "2px solid #d6006e"
										: "2px solid rgba(25, 16, 22, 0.2)",
								}}
								onClick={() => {
									setActiveImageIndex(i);
									setMainImage(image);
									onImageSelect(i);
								}}

							/>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
};

// Price Display Component
const PriceDisplay = ({ prices }: { prices: { price: number; previousPrice: number } }) => {
	const { currency } = useFormatters();

	return (
		<div className="flex items-baseline gap-3 mb-4">
			<span className="font-display text-3xl md:text-4xl text-magenta">{currency(prices.price)}</span>
			{prices.previousPrice > prices.price && (
				<span className="text-lg md:text-xl text-secondary-300 line-through">{currency(prices.previousPrice)}</span>
			)}
		</div>
	);
};

// Attribute Selection Component
const AttributeSelection = ({
	attributes,
	selectedAttributes,
	invalidOptions,
	onAttributeSelect,
}: {
	attributes: any[];
	selectedAttributes: string[];
	invalidOptions: string[][];
	onAttributeSelect: (index: number, value: string) => void;
}) => (
	<div className="space-y-4">
		{attributes.map((attr, index) => {
			const disabled = index > 0 && selectedAttributes[index - 1] === undefined;

			return (
				<div key={index} className={`space-y-2 ${disabled ? "opacity-50" : ""}`}>
					<p className="font-display text-ink text-base">{attr.key}</p>
					<div className="flex flex-wrap gap-3">
						{attr.options.map((option: string, optionIndex: number) => {
							const isSelected = selectedAttributes[index] === option;
							const isDisabled = invalidOptions[index]?.includes(option);
							const isImage = attr.types?.[optionIndex] === "image";
							const isColor = attr.types?.[optionIndex] === "code";

							return (
								<button
									key={optionIndex}
									onClick={() => !isDisabled && onAttributeSelect(index, option)}
									disabled={disabled || isDisabled}
									className={`
										inline-flex items-center justify-center min-w-[48px] h-11 px-4 border-2 rounded-full
										transition-all duration-200 text-sm font-semibold
 										${
 											isSelected
 												? "border-magenta bg-primary-50 text-magenta"
 												: `border-ink/30 bg-white text-ink ${!isDisabled ? "hover:border-ink" : ""}`
 										}
 										${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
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

											style={{
												boxShadow: "inset 0 1px 1px rgba(0,0,0,.1)",
											}}
										/>
									) : isColor ? (
										<div
											className="w-6 h-6 rounded-full border border-gray-300"
											style={{
												backgroundColor: attr.colors[optionIndex],
												filter: "drop-shadow(0px 0.5px 2px rgba(0, 0, 0, 0.25))",
											}}
										/>
									) : (
										<span className="font-medium">{option}</span>
									)}
								</button>
							);
						})}
					</div>
				</div>
			);
		})}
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
	onNotifyMe,
	addToCartLabel,
	buyNowLabel,
	addToCartColor,
	buyNowColor,
	showBuyNow = true,
}: {
	isOutOfStock: boolean;
	isPreOrder: boolean;
	cartLoading: boolean;
	showVariationError: boolean;
	attributeSelectMessage: string;
	onAddToCart: () => void;
	onBuyNow: () => void;
	onNotifyMe: (data: any) => void;
	addToCartLabel?: string;
	buyNowLabel?: string;
	addToCartColor?: string;
	buyNowColor?: string;
	showBuyNow?: boolean;
}) => {
	if (showVariationError) {
		return (
			<button disabled className="w-full py-3 px-6 rounded-full bg-red-100 text-red-600 font-bold cursor-not-allowed">
				{attributeSelectMessage}
			</button>
		);
	}

	if (isOutOfStock) {
		return (
			<div className="space-y-3">
				<button
					disabled
					className="w-full py-3 px-6 rounded-full bg-secondary-200 text-secondary-500 font-bold cursor-not-allowed"
				>
					Out of Stock
				</button>
				<button
					onClick={() => onNotifyMe({})}
					className="w-full py-3 px-6 border-2 border-ink text-ink rounded-full font-bold hover:bg-ink hover:text-white transition-colors flex items-center justify-center gap-2"
				>
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
					</svg>
					Notify Me
				</button>
			</div>
		);
	}

	if (isPreOrder) {
		return (
			<AnimatedButton
				onClick={onBuyNow}
				disabled={cartLoading}
				className="w-full py-3 px-6 rounded-full font-bold"
				btnType="primary"
			>
				{cartLoading ? "Processing..." : "Pre Order"}
			</AnimatedButton>
		);
	}

	return (
		<div className="flex gap-4 pt-1">
			<AnimatedButton
				onClick={onAddToCart}
				disabled={cartLoading}
				className="w-full max-w-[220px] py-3 px-4 border-2 border-ink text-ink bg-white hover:bg-ink hover:text-white rounded-full font-bold"
				btnType="primary"
				isAddToCart={true}
				bgColor={addToCartColor}
			>
				{cartLoading ? "Adding..." : addToCartLabel || "Add To Cart"}
			</AnimatedButton>
			{showBuyNow && (
				<AnimatedButton
					onClick={onBuyNow}
					disabled={cartLoading}
					className="w-full max-w-[220px] py-3 px-4 rounded-full font-bold"
					btnType="primary"
					bgColor={buyNowColor}
				>
					{cartLoading ? "Processing..." : buyNowLabel || "Buy Now"}
				</AnimatedButton>
			)}
		</div>
	);
};

// Main Product Top Section Component
const ProductTopSection = ({
	product,
	productSettings,
	selectedSku,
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
	showVariationError,
	containerHeight,
	zoom,
	invalidOptions,
	existsInCart,
	attributeSelectMessage,
	sectionClasses,
	containerRef,
	onAddToCart,
	onBuyNow,
	onAttributeSelect,
	onImageSelect,
	onMouseMove,
	onMouseEnter,
	onMouseLeave,
	onShare,
	onNotifyMe,
	onAddToWishlist,
	isInWishlist,
	isAddingToWishlist,
}: ProductTopSectionProps) => {
	const [localActiveImageIndex, setLocalActiveImageIndex] = useState(activeImageIndex);
	const [mainImage, setMainImage] = useState("");

	// Merchant-authored product.main options (default = current behaviour).
	const ps = productSettings || {};
	const galleryRight = ps.galleryPosition === "right";
	const showShare = ps.showShare !== false;
	const showReviews = ps.showReviews !== false;
	const showStock = ps.showStock !== false;
	const showWishlist = ps.showWishlist !== false;

	return (
		<div className={sectionClasses}>
			<div className="container mx-auto px-4 py-6 border-b border-gray-200/20 pb-8">
				<Breadcrumb items={breadcrumb} />

				<div className={`md:flex gap-4 ${galleryRight ? "md:flex-row-reverse" : ""}`}>
					{/* Left Column - Images (52% width) */}
					<div className="flex-[0_0_52%] pb-6 md:pb-0 flex flex-col items-start md:gap-4 w-[90%] md:w-auto mx-auto">
						<ImageGallery
							product={product as ExtendedProductDetails}
							images={images}
							activeImageIndex={localActiveImageIndex}
							activeImage={activeImage}
							setActiveImageIndex={setLocalActiveImageIndex}
							containerHeight={containerHeight}
							setMainImage={setMainImage}
							onImageSelect={onImageSelect}
							onMouseMove={onMouseMove}
							onMouseEnter={onMouseEnter}
							onMouseLeave={onMouseLeave}
							containerRef={containerRef}
							zoom={zoom}
							zoomEnabled={ps.zoomEffect !== "off"}
							galleryRight={galleryRight}
						/>
					</div>

					{/* Right Column - Product Details (Flex-1) */}
					<div className="flex-1 relative md:pl-[3%] md:border-r md:border-gray-200/20 space-y-5 last:mb-0">
						{/* Brand */}
						{product.brand?.logo && (
							<div className="inline-flex bg-gray-100/10 p-1 px-3.5 mb-7">
								<a href={`/brand/${product.brand.slug}`}>
									<Image
										src={getS3ImageUrl(product.brand.logo)}
										alt={product.brand.name}
										width={70}
										height={40}
										className="object-contain max-h-[45px]"

									/>
								</a>
							</div>
						)}

						{/* Category kicker */}
						{(product as ExtendedProductDetails).categories?.[0]?.name && (
							<div className="kicker">{(product as ExtendedProductDetails).categories?.[0]?.name}</div>
						)}

						{/* Product Name and Share */}
						<div className="flex gap-4 items-center pr-2">
							<h1 className="font-display text-2xl md:text-4xl leading-tight text-ink">{product.name}</h1>
							{showShare && (
							<button
								onClick={onShare}
								className="p-2 text-secondary-400 hover:text-magenta transition-colors"
							>
								<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
									<path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
								</svg>
							</button>
							)}
						</div>

						{/* Rating */}
						{showReviews && (() => {
							const review = (product as ExtendedProductDetails).review;
							if (!review?.totalReview || review.totalReview <= 0) {
								return <p className="text-xs md:text-sm text-secondary-400 font-semibold">No Review Yet</p>;
							}
							return (
								<div className="flex items-center gap-1 py-0.5">
									{[...Array(5)].map((_, starIndex) => (
										<svg
											key={starIndex}
											className={`w-4 h-4 ${
												starIndex < Math.floor(review.avgRating || 0)
													? "text-magenta"
													: "text-secondary-200"
											}`}
											fill="currentColor"
											viewBox="0 0 20 20"
										>
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
										</svg>
									))}
								</div>
							);
						})()}

						{/* Price */}
						<PriceDisplay prices={prices} />

						{/* Short Description */}
						<div
							className="text-gray-600 prose prose-sm max-w-none overflow-auto hide-scrollbar last:!mb-0 !mb-0"
							dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.shortDescription) }}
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
						{selectedSku &&
							!isOutOfStock &&
							showStock &&
							!!selectedSku.stockQuantity && (
								<div className="flex gap-4 items-center mt-8 !mb-0 flex-wrap">
									<p className="text-sm font-medium">
										Stock Quantity:{" "}
										<span className="text-base font-normal">{selectedSku.stockQuantity}</span>
									</p>
								</div>
							)}

						{/* Warranty */}
						{(product as ExtendedProductDetails).warrantyType && (
							<div className="flex gap-2 items-center text-magenta font-semibold text-sm mt-6">
								<p>Warranty :</p>
								<div title={(product as ExtendedProductDetails).warrantyType}>
									<span>{(product as ExtendedProductDetails).warranty}</span>
								</div>
							</div>
						)}

						{/* Action Buttons */}
						<div className="flex gap-3 items-center">
							<ActionButtons
								isOutOfStock={isOutOfStock}
								isPreOrder={isPreOrder}
								cartLoading={cartLoading}
								showVariationError={showVariationError}
								attributeSelectMessage={attributeSelectMessage}
								onAddToCart={onAddToCart}
								onBuyNow={onBuyNow}
								onNotifyMe={onNotifyMe}
								addToCartLabel={ps.addToCartLabel}
								buyNowLabel={ps.buyNowLabel}
								addToCartColor={ps.addToCartColor}
								buyNowColor={ps.buyNowColor}
								showBuyNow={ps.showBuyNow !== false}
							/>

							{/* Wishlist Button */}
							{showWishlist && onAddToWishlist && (
								<button
									onClick={onAddToWishlist}
									disabled={isAddingToWishlist}
									className="flex items-center justify-center w-11 h-11 rounded-full border-2 border-ink hover:border-magenta transition-colors cursor-pointer"
									title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
								>
									<svg
										className={`w-5 h-5 transition-colors duration-200 ${
											isInWishlist ? "text-red-500 fill-red-500" : "text-gray-400 fill-none"
										}`}
										stroke="currentColor"
										strokeWidth="2"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
										/>
									</svg>
								</button>
							)}
						</div>

						{/* Trust badges — RANGEEN */}
						<div className="mt-2 border-2 border-ink rounded-xl p-5 flex flex-col gap-3">
							{[
								"Cash on Delivery available nationwide",
								"bKash & cards accepted · secure checkout",
								"7-day easy returns & size exchange",
							].map((perk, i) => (
								<div key={i} className="flex gap-3 items-center text-sm font-medium text-ink">
									<span className="w-2.5 h-2.5 bg-magenta rounded-full flex-none" />
									{perk}
								</div>
							))}
						</div>

						{/* WhatsApp Button (if enabled) */}
						{false && (
							<a
								href="#"
								className="mt-4 max-w-xs flex items-center gap-2 py-2 px-2 md:py-3 md:px-4 bg-white border border-gray-300 text-green-600 rounded-sm hover:bg-gray-50 transition-colors"
							>
								<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
								</svg>
								<span className="font-medium text-[#075E54] text-base">Chat on WhatsApp</span>
							</a>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductTopSection;
