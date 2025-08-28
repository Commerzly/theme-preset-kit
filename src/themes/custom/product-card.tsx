// =============================================================================
// PRODUCT CARD PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import { useProductData } from "@/hooks/useProductData";
import { getS3ImageUrl } from "@/lib/utils";
import { ProductCardProps } from "@/types/product";
import Image from "next/image";
import AnimatedButton from "@/components/ui/AnimatedButton";

// Main ProductCard Component
const ProductCard = ({
	product,
	type,
	cart,
	wishlist,
	quantity,
	selectedAttributes,
	isOnCart,
	outOfStock,
	isHighQuantity,
	exededQuantity,
	availableQuantity,
	settings,
	isOutOfStock,
	discountText,
	productUrl,
	prices,
	onProductClick,
	onAddToCart,
	onBuyNow,
	onAddToWishlist,
	onRemoveFromWishlist,
	onQuantityChange,
	onRemove,
	onClose,
}: ProductCardProps) => {
	const { convertNameChar, getImageArray } = useProductData();

	const cardWidth = settings?.cardWidth || 500;
	const cardHeight = settings?.cardHeight || 500;

	return (
		<div
			className={getCardClasses(
				type,
				cart || false,
				wishlist || false,
				isOutOfStock
			)}
			onClick={(e) => {
				e.stopPropagation();
				const target = e.target as HTMLElement;
				if (
					!target?.classList.contains("no-click") &&
					!target?.closest(".no-click")
				) {
					onClose?.();
				}
			}}>
			{/* Card Top - Image Section */}
			<div className={getCardTopClasses(type, cart || false)}>
				<button onClick={onProductClick} className="w-full h-full">
					<Image
						className="w-full"
						src={getS3ImageUrl(
							getImageArray(product.thumbnail)[0] || "",
							"MEDIA",
							type === "full" ? "lg" : "md"
						)}
						alt={product.name}
						blurDataURL="https://www.unfe.org/wp-content/uploads/2019/04/SM-placeholder.png"
						placeholder="blur"
						layout="responsive"
						width={type !== "full" ? cardWidth : undefined}
						height={type !== "full" ? cardHeight : undefined}
						unoptimized={true}
						objectFit="contain"
						style={{
							aspectRatio:
								type === "full"
									? undefined
									: cardWidth / cardHeight,
							objectFit: "contain",
							height: type === "xs" ? "100%" : undefined,
						}}
					/>
				</button>

				{/* Discount Tag */}
				{discountText && (
					<div
						className={`absolute left-0 top-0 text-white bg-blue-600 -rotate-45 flex items-end justify-center -translate-x-1/2 -translate-y-1/2 shadow-md ${
							type === "xs"
								? "w-24 h-20 text-xs"
								: "w-28 h-24 text-sm"
						}`}
						style={{
							...(settings?.discountTagBGColor && {
								backgroundColor: settings.discountTagBGColor,
							}),
							...(settings?.discountTagTextColor && {
								color: settings.discountTagTextColor,
							}),
						}}>
						<p className="font-semibold px-2 py-1">
							{discountText}
						</p>
					</div>
				)}
			</div>

			{/* Card Body - Content Section */}
			<div className={getCardBodyClasses(type, cart || false)}>
				<button onClick={onProductClick} className="w-full text-left">
					<div className="w-full">
						<div className={getCardTextContentsClasses(type)}>
							{/* Brand Logo */}
							{type !== "xs" &&
								!settings?.hideBrand &&
								product.brandLogo && (
									<div className="relative w-14 h-4 sm:h-5 md:w-18 md:h-7 mb-1.5 sm:mb-2">
										<Image
											src={getS3ImageUrl(
												product.brandLogo
											)}
											alt="brand"
											layout="fill"
											objectFit="contain"
											className="w-full h-full"
											unoptimized={true}
										/>
									</div>
								)}

							{/* Product Title */}
							<ProductTitle
								className={getProductTitleClasses(type)}
								title={convertNameChar(product.name)}
							/>

							{/* Price or Out of Stock */}
							{isOutOfStock ? (
								<p className="w-[95%] py-1.5 px-1 text-center bg-gray-200 text-base font-medium text-blue-600 rounded-md">
									Out of stock !
								</p>
							) : (
								!settings?.hidePrice && (
									<CardPriceTag
										className="mt-0.5 sm:mt-1"
										price={prices.price}
										previousPrice={
											prices.previousPrice > prices.price
												? prices.previousPrice
												: undefined
										}
									/>
								)
							)}

							{/* Reviews */}
							{!settings?.hideReview && (
								<>
									{product?.review?.totalReview &&
									product.review.totalReview > 0 ? (
										<RatingStars
											rating={
												product.review
													.avgRating as number
											}
											size="sm"
											className="py-0.5 sm:py-2"
										/>
									) : (
										<p className="text-xs md:text-sm text-blue-700 font-semibold mt-2">
											No Review Yet
										</p>
									)}
								</>
							)}

							{/* Selected Attributes for Cart */}
							{cart && selectedAttributes && (
								<div className="flex gap-2 flex-wrap">
									{selectedAttributes.map(
										(attribute, index) => (
											<p
												key={index}
												className="text-xs text-gray-500 px-1 border border-gray-300 mb-1 rounded">
												{attribute.value}
											</p>
										)
									)}
								</div>
							)}
						</div>
					</div>
				</button>

				{/* Action Buttons */}
				{type !== "xs" && type !== "sm" && (
					<CardButtons
						type={type === "full" ? "full" : "md"}
						addToCard={settings?.addToCart}
						buyNow={settings?.buyNow}
						onAddToCart={onAddToCart}
						onBuyNow={onBuyNow}
						isOutOfStock={isOutOfStock}
					/>
				)}

				{/* Cart/Wishlist specific buttons */}
				{cart && onRemove && (
					<Button
						className="mt-2 w-full"
						btnType="gray"
						onClick={onRemove}>
						Remove
					</Button>
				)}

				{wishlist && onRemoveFromWishlist && (
					<Button
						className="mt-2 w-full"
						btnType="gray"
						onClick={onRemoveFromWishlist}>
						Remove from Wishlist
					</Button>
				)}
			</div>
		</div>
	);
};

export default ProductCard;

// Rating Stars Component
const RatingStars = ({
	rating,
	size = "sm",
	className = "",
}: {
	rating: number;
	size?: string;
	className?: string;
}) => (
	<div className={`flex items-center gap-1 ${className}`}>
		{[1, 2, 3, 4, 5].map((star) => (
			<svg
				key={star}
				className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} ${
					star <= rating ? "text-yellow-400" : "text-gray-300"
				} fill-current`}
				viewBox="0 0 20 20">
				<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
			</svg>
		))}
	</div>
);

// Button Component (simplified version)
const Button = ({
	children,
	className = "",
	btnType = "primary",
	onClick,
	disabled = false,
}: {
	children: React.ReactNode;
	className?: string;
	btnType?: "primary" | "secondary" | "gray";
	onClick?: () => void;
	disabled?: boolean;
}) => {
	const baseClasses = "px-4 py-2 rounded-lg font-medium transition-colors";
	const typeClasses = {
		primary: "bg-blue-600 hover:bg-blue-700 text-white",
		secondary: "bg-green-600 hover:bg-green-700 text-white",
		gray: "bg-gray-500 hover:bg-gray-600 text-white",
	};

	return (
		<button
			className={`${baseClasses} ${typeClasses[btnType]} ${className} ${
				disabled ? "opacity-50 cursor-not-allowed" : ""
			}`}
			onClick={onClick}
			disabled={disabled}>
			{children}
		</button>
	);
};

// Helper functions for CSS classes
const getCardClasses = (
	type: ProductCardProps["type"],
	cart: boolean,
	wishlist: boolean,
	isOutOfStock: boolean
): string => {
	let classes =
		"w-full h-full p-0 bg-white cursor-pointer relative overflow-hidden border-[0.5px] border-gray-200 transition-all duration-300";

	// Type-specific classes
	if (type === "xl") classes += " ";
	if (type === "2lg") classes += " p-0";
	if (type === "lg") classes += " border-none rounded-sm hover:shadow-md";
	if (type === "md" || type === "xs") classes += " flex items-center";
	if (type === "full") classes += " md:flex items-center";
	if (type === "sm") classes += " hover:shadow-md";

	// State classes
	if (cart) classes += " bg-transparent";
	if (isOutOfStock) classes += " opacity-80";

	return classes;
};

const getCardTopClasses = (
	type: ProductCardProps["type"],
	cart: boolean
): string => {
	let classes = "w-full bg-white relative overflow-hidden";

	if (type === "xs") classes += " max-w-[35%]";
	if (cart) classes += " w-28 2xl:w-36";
	if (type === "full")
		classes +=
			" flex-[0_0_60%] h-[200px] md:h-[400px] relative md:mr-4 bg-transparent";
	if (type === "md") classes += " flex-[0_0_55%] h-full grid items-center";
	if (type === "2lg") classes += " md:transition-transform duration-[400ms]";

	return classes;
};

const getCardBodyClasses = (
	type: ProductCardProps["type"],
	cart: boolean
): string => {
	let classes = "p-2 sm:py-4 sm:p-4 md:py-4 2xl:p-4";

	if (type === "sm") classes += " p-2 sm:py-2 sm:p-4 sm:pb-3 md:pb-3";
	if (type === "full") classes += " p-6";
	if (type === "xs") classes += " p-0 px-2 sm:px-4 flex-1";
	if (cart) classes += " bg-transparent py-1";

	return classes;
};

const getCardTextContentsClasses = (type: ProductCardProps["type"]): string => {
	let classes = "flex flex-col items-center text-center";
	if (type === "xs") classes += " items-start text-left";
	return classes;
};

const getProductTitleClasses = (type: ProductCardProps["type"]): string => {
	let classes =
		"leading-[1.3] text-xs text-gray-800 sm:text-sm md:text-base font-semibold mt-0 overflow-hidden mb-1 line-clamp-2";

	if (type === "full") classes += " text-base";
	if (type === "xs") classes += " text-xs sm:text-sm font-semibold w-full";
	if (type === "xl") classes += " mt-0";

	return classes;
};

// Product Title Component
const ProductTitle = ({
	title,
	className = "",
}: {
	title: string;
	className?: string;
}) => (
	<h4 className={className} title={title}>
		{title}
	</h4>
);

// Card Price Tag Component
const CardPriceTag = ({
	price,
	previousPrice,
	vat,
	className = "",
	reverse = false,
	size = "md",
}: {
	price: number;
	previousPrice?: number;
	vat?: number;
	className?: string;
	reverse?: boolean;
	size?: "md" | "lg";
}) => {
	const { numberWithCommas } = useProductData();

	const priceTagClasses = `flex items-center justify-center gap-x-2 flex-wrap ${
		reverse ? "flex-row-reverse justify-end" : ""
	} ${size === "lg" ? "text-lg" : ""} ${className}`;

	const priceClasses = `text-sm md:text-base font-bold text-blue-600 ${
		size === "lg" ? "text-base md:text-2xl" : ""
	}`;

	const prePriceClasses = `text-xs md:text-sm text-gray-500 relative ${
		size === "lg" ? "text-sm md:text-base" : ""
	}`;

	return (
		<p className={priceTagClasses}>
			<span className={priceClasses}>Tk. {numberWithCommas(price)}</span>

			{!!previousPrice && previousPrice > price && (
				<span className={prePriceClasses}>
					<span className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-500"></span>
					Tk. {numberWithCommas(previousPrice)}
				</span>
			)}

			{!!vat && <span className="text-xs text-gray-500">(incl VAT)</span>}
		</p>
	);
};

// Card Buttons Component
const CardButtons = ({
	type = "full",
	addToCard = false,
	buyNow = false,
	onAddToCart,
	onBuyNow,
	isOutOfStock = false,
}: {
	type?: "full" | "md";
	addToCard?: boolean;
	buyNow?: boolean;
	onAddToCart?: () => void;
	onBuyNow?: () => void;
	isOutOfStock?: boolean;
}) => (
	<div className="flex gap-2 mt-2">
		{buyNow && (
			<AnimatedButton
				className={`${type === "full" ? "w-full" : "px-6"} no-click`}
				btnType="secondary"
				onClick={onBuyNow}
				disabled={isOutOfStock}>
				Buy Now
			</AnimatedButton>
		)}

		{addToCard && (
			<AnimatedButton
				className={`${type === "full" ? "w-full" : "px-6"} no-click`}
				btnType="gray"
				onClick={onAddToCart}
				disabled={isOutOfStock}
				isAddToCart={true}>
				Add to Cart
			</AnimatedButton>
		)}
	</div>
);
