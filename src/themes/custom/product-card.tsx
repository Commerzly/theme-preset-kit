// =============================================================================
// PRODUCT CARD PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	useProductData,
	useFormatters,
	getS3ImageUrl,
	placeholderImage,
	ProductCardProps,
	Image,
	AnimatedButton,
	useProductCardStyle,
	type ResolvedProductCardStyle,
} from "../imports";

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
	onQuickView,
	onCardAction,
	onAddToWishlist,
	onRemoveFromWishlist,
	onQuantityChange,
	onRemove,
	onClose,
}: ProductCardProps) => {
	const { convertNameChar, getImageArray } = useProductData();
	const { currency } = useFormatters();
	// Merchant overrides (per-section settings → theme-wide Appearance).
	// Every value may be undefined — then the theme's own look below stands.
	const cardStyle = useProductCardStyle(settings);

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
			style={{
				backgroundColor: cardStyle.card.bg,
				borderColor: cardStyle.card.border,
			}}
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
						) || placeholderImage}
						alt={product.name}
						layout="responsive"
						// next/image needs intrinsic dimensions unless it is a
						// `fill` image. Passing undefined for the wide card threw
						// "missing required width property" and took the whole
						// page down with it — the aspect ratio below is what makes
						// `full` fluid, not the absence of these.
						width={cardWidth}
						height={cardHeight}
						unoptimized={true}
						// `cover`, not `contain`: the card fixes its own aspect
						// ratio, and merchant photos are every shape. `contain`
						// drew white bars beside any photo that did not match the
						// tile — which is most of them on a real catalog.
						objectFit="cover"
						style={{
							aspectRatio:
								type === "full"
									? undefined
									: cardWidth / cardHeight,
							objectFit: "cover",
							height: type === "xs" ? "100%" : undefined,
						}}
					/>
				</button>

				{/* Discount Tag — magenta pill */}
				{discountText && (
					<div
						className={`absolute left-3 top-3 z-10 rounded-full bg-magenta text-white ${
							type === "xs" ? "text-[10px]" : "text-xs"
						}`}
						style={{
							backgroundColor:
								cardStyle.discountTag.bg ??
								settings?.discountTagBGColor ??
								undefined,
							color:
								cardStyle.discountTag.text ??
								settings?.discountTagTextColor ??
								undefined,
						}}>
						<p className="font-bold uppercase tracking-wide px-3 py-1">
							{discountText}
						</p>
					</div>
				)}
				{/* Quick View — the card's primary button is now merchant-configurable
				    (product page / direct add), so the modal needs its own way in. */}
				{onQuickView && !cart && !wishlist && (
					<button
						type="button"
						aria-label="Quick view"
						title="Quick view"
						className="no-click absolute bottom-3 left-3 z-10 flex items-center gap-[6px] rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 shadow-sm transition-colors hover:bg-gray-900 hover:text-white"
						onClick={(e) => {
							e.stopPropagation();
							e.preventDefault();
							onQuickView();
						}}
					>
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M1.5 12s3.75-7.5 10.5-7.5S22.5 12 22.5 12s-3.75 7.5-10.5 7.5S1.5 12 1.5 12z" /><circle cx="12" cy="12" r="3" /></svg>
						Quick View
					</button>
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
											) || placeholderImage}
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
								color={cardStyle.title.color}
							/>

							{/* Price or Out of Stock */}
							{isOutOfStock ? (
								<p className="w-[95%] py-1.5 px-1 text-center bg-cream border-2 border-ink text-base font-bold text-ink rounded-full">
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
										color={cardStyle.price.color}
										saleColor={cardStyle.price.saleColor}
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
										<p className="text-xs md:text-sm text-[#8a7a6c] font-semibold mt-2">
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
						onCardAction={onCardAction}
						onBuyNow={onBuyNow}
						isOutOfStock={isOutOfStock}
						cardStyle={cardStyle}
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
					star <= rating ? "text-magenta" : "text-gray-300"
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
	const baseClasses = "px-5 py-2.5 rounded-full font-bold transition-colors";
	const typeClasses = {
		primary: "bg-magenta hover:bg-primary-600 text-white",
		secondary: "bg-ink hover:bg-magenta text-white",
		gray: "bg-ink hover:bg-magenta text-white",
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
		"w-full h-full p-0 bg-white cursor-pointer relative overflow-hidden border-2 border-ink rounded-xl transition-transform duration-300";

	// Type-specific classes
	if (type === "xl") classes += " ";
	if (type === "2lg") classes += " p-0";
	if (type === "lg") classes += " rounded-xl";
	if (type === "md" || type === "xs") classes += " flex items-center";
	if (type === "full") classes += " md:flex items-center";
	if (type === "sm") classes += " ";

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
		"leading-[1.3] text-xs text-ink sm:text-sm md:text-base font-bold mt-0 overflow-hidden mb-1 line-clamp-2";

	if (type === "full") classes += " text-base";
	if (type === "xs") classes += " text-xs sm:text-sm font-semibold w-full";
	if (type === "xl") classes += " mt-0";

	return classes;
};

// Product Title Component
const ProductTitle = ({
	title,
	className = "",
	color,
}: {
	title: string;
	className?: string;
	/** Merchant override; undefined keeps the theme's `text-ink` class. */
	color?: string;
}) => (
	<h4 className={className} title={title} style={{ color }}>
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
	color,
	saleColor,
}: {
	price: number;
	previousPrice?: number;
	vat?: number;
	className?: string;
	reverse?: boolean;
	size?: "md" | "lg";
	/** Merchant overrides; undefined keeps the theme's `text-ink` class. */
	color?: string;
	saleColor?: string;
}) => {
	const { currency } = useFormatters();

	const priceTagClasses = `flex items-center justify-center gap-x-2 flex-wrap ${
		reverse ? "flex-row-reverse justify-end" : ""
	} ${size === "lg" ? "text-lg" : ""} ${className}`;

	const priceClasses = `text-sm md:text-base font-bold text-ink ${
		size === "lg" ? "text-base md:text-2xl" : ""
	}`;

	const prePriceClasses = `text-xs md:text-sm text-[#9a8c80] relative ${
		size === "lg" ? "text-sm md:text-base" : ""
	}`;

	// Sale color wins on the current price only when the product is discounted.
	// The struck-through original price keeps the theme's own muted color.
	const hasDiscount = !!previousPrice && previousPrice > price;
	const currentColor = hasDiscount ? saleColor ?? color : color;

	return (
		<p className={priceTagClasses}>
			<span className={priceClasses} style={{ color: currentColor }}>
				{currency(price)}
			</span>

			{!!previousPrice && previousPrice > price && (
				<span className={prePriceClasses}>
					<span className="absolute top-1/2 left-0 w-full h-[1px] bg-[#9a8c80]"></span>
					{currency(previousPrice)}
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
	onCardAction,
	onBuyNow,
	isOutOfStock = false,
	cardStyle,
}: {
	type?: "full" | "md";
	addToCard?: boolean;
	buyNow?: boolean;
	onAddToCart?: () => void;
	onCardAction?: () => void;
	onBuyNow?: () => void;
	isOutOfStock?: boolean;
	cardStyle?: ResolvedProductCardStyle;
}) => (
	<div className="flex gap-2 mt-2">
		{buyNow && (
			<AnimatedButton
				className={`${
					type === "full" ? "w-full" : "px-6"
				} rounded-full font-bold no-click`}
				btnType="secondary"
				onClick={onBuyNow}
				disabled={isOutOfStock}
				bgColor={cardStyle?.buyNow.bg}
				textColor={cardStyle?.buyNow.text}
				hoverBgColor={cardStyle?.buyNow.hoverBg}>
				Buy Now
			</AnimatedButton>
		)}

		{addToCard && (
			<AnimatedButton
				className={`${
					type === "full" ? "w-full" : "px-6"
				} rounded-full font-bold no-click`}
				btnType="gray"
				onClick={onCardAction || onAddToCart}
				disabled={isOutOfStock}
				isAddToCart={true}
				bgColor={cardStyle?.addToCart.bg}
				textColor={cardStyle?.addToCart.text}
				hoverBgColor={cardStyle?.addToCart.hoverBg}>
				Add to Cart
			</AnimatedButton>
		)}
	</div>
);
