/**
 * Color Settings Type Definitions
 * Defines the structure for theme color configuration across the application
 */

/**
 * Shop-level color configuration
 * These are the primary brand colors set at the shop level
 */
export interface ShopColorSettings {
	/** Primary brand color - used for main CTAs, links, active states */
	primary?: string;
	/** Secondary brand color - used for secondary buttons and accents */
	secondary?: string;
	/** Accent color - used for highlights, success states */
	accent?: string;
	/** Danger/error color - used for destructive actions, error states */
	danger?: string;
	/** Warning color - used for warning messages and alerts */
	warning?: string;
	/** Info color - used for informational messages */
	info?: string;
	/** Success color - used for success messages and positive actions */
	success?: string;
	/** Dark color - used for text and dark backgrounds */
	dark?: string;
	/** Light color - used for light backgrounds and borders */
	light?: string;
}

/**
 * Global theme color scheme
 * Applied theme-wide, can override shop colors
 */
export interface GlobalColorScheme {
	primary?: string;
	secondary?: string;
	accent?: string;
	danger?: string;
	success?: string;
	warning?: string;
	info?: string;
}

/**
 * Button-specific color configuration
 */
export interface ButtonColorSettings {
	/** Primary button background */
	primary?: string;
	/** Primary button hover state */
	primaryHover?: string;
	/** Primary button text color */
	primaryText?: string;
	/** Secondary button background */
	secondary?: string;
	/** Secondary button hover state */
	secondaryHover?: string;
	/** Secondary button text color */
	secondaryText?: string;
	/** Danger button background */
	danger?: string;
	/** Danger button hover state */
	dangerHover?: string;
	/** Danger button text color */
	dangerText?: string;
}

/**
 * Header-specific color configuration
 */
export interface HeaderColorSettings {
	/** Top section background color */
	topBgColor?: string;
	/** Top section text color */
	topTextColor?: string;
	/** Bottom section background color */
	bottomBgColor?: string;
	/** Bottom section text color */
	bottomTextColor?: string;
	/** Cart button background color */
	cartButtonColor?: string;
	/** Cart button text color */
	cartButtonTextColor?: string;
	/** Cart badge background color */
	cartBadgeColor?: string;
	/** Cart badge text color */
	cartBadgeTextColor?: string;
	/** Phone button background color */
	phoneButtonColor?: string;
	/** Phone button text color */
	phoneButtonTextColor?: string;
	/** Navigation hover background color */
	navHoverColor?: string;
	/** Main menu slug */
	mainMenu?: string;
	/** Navigation menu slug */
	navMenu?: string;
	/** Show floating cart widget */
	showFloatingCart?: boolean;
}

/**
 * Footer-specific color configuration
 */
export interface FooterColorSettings {
	/** Footer background color */
	bgColor?: string;
	/** Footer text color */
	fontColor?: string;
	/** Footer link color */
	linkColor?: string;
	/** Footer link hover color */
	linkHoverColor?: string;
	/** Social button background color */
	socialButtonColor?: string;
	/** Social button hover color */
	socialButtonHoverColor?: string;
	/** Social button icon color */
	socialIconColor?: string;
	/** Footer menu configurations */
	menu1?: string;
	menu2?: string;
	menu3?: string;
	footerTitle1?: string;
	footerTitle2?: string;
	footerTitle3?: string;
	footerText?: string;
	hidePoweredBy?: boolean;
	/** Hide WhatsApp floating button */
	hideWhatsappButton?: boolean;
	/** Hide call floating button */
	hideCallButton?: boolean;
	/** Footer bottom navigation items */
	footerBottomNavs?: string[];
	/** Hide store locator */
	hideStoreLocator?: boolean;
	/** Hide footer bottom navigation */
	hideFooterBottomNavs?: boolean;
}

/**
 * Product card color configuration
 */
export interface ProductPageSettings {
	/** Product card background */
	cardBgColor?: string;
	/** Product card border color */
	cardBorderColor?: string;
	/** Discount tag background */
	discountTagBgColor?: string;
	/** Discount tag text color */
	discountTagTextColor?: string;
	/** Add to cart button color */
	addToCartButtonColor?: string;
	/** Add to cart button hover color */
	addToCartButtonHoverColor?: string;
	/** Price color */
	priceColor?: string;
	/** Sale price color */
	salePriceColor?: string;
	/** Show price range for variable products (non-color setting, but in product settings) */
	showPriceRange?: boolean;
	/** Hide review section on product pages and cards */
	hideReview?: boolean;
	/** Hide related products section on product pages */
	hideRelatedProducts?: boolean;
	/** Hide similar products section on product pages */
	hideSimilarProducts?: boolean;
}

/**
 * Complete theme color settings
 * This is the structure stored in S3 theme-settings.json
 */
export interface ThemeColorSettings {
	/** Global color scheme */
	globalColors?: GlobalColorScheme;
	/** Button colors */
	buttonColors?: ButtonColorSettings;
	/** Header colors */
	headerSettings?: HeaderColorSettings;
	/** Footer colors */
	footerSettings?: FooterColorSettings;
	/** Product colors */
	productSettings?: ProductPageSettings;
}

/**
 * Resolved theme colors
 * This is what useThemeColors() returns - all colors resolved with fallbacks
 */
export interface ResolvedThemeColors {
	// Primary colors
	primary: string;
	primaryHover: string;
	primaryText: string;

	// Secondary colors
	secondary: string;
	secondaryHover: string;
	secondaryText: string;

	// Semantic colors
	accent: string;
	danger: string;
	dangerHover: string;
	success: string;
	warning: string;
	info: string;

	// Neutral colors
	dark: string;
	light: string;
	gray: string;

	// Header colors
	header: {
		topBg: string;
		topText: string;
		bottomBg: string;
		bottomText: string;
		cartButton: string;
		cartButtonText: string;
		cartBadge: string;
		cartBadgeText: string;
		phoneButton: string;
		phoneButtonText: string;
		navHover: string;
	};

	// Footer colors
	footer: {
		bg: string;
		text: string;
		link: string;
		linkHover: string;
		socialButton: string;
		socialButtonHover: string;
		socialIcon: string;
	};

	// Product colors
	product: {
		cardBg: string;
		cardBorder: string;
		discountTagBg: string;
		discountTagText: string;
		addToCartButton: string;
		addToCartButtonHover: string;
		price: string;
		salePrice: string;
	};
}

/**
 * Default color values
 * Used as fallbacks when no custom colors are set
 */
export const DEFAULT_COLORS: ResolvedThemeColors = {
	// Primary colors (RANGEEN magenta)
	primary: "#d6006e",
	primaryHover: "#b8005f",
	primaryText: "#FFFFFF",

	// Secondary colors (Ink)
	secondary: "#191016",
	secondaryHover: "#000000",
	secondaryText: "#FFFFFF",

	// Semantic colors
	accent: "#1e3d34", // Deep green
	danger: "#d6006e", // Magenta
	dangerHover: "#b8005f",
	success: "#1e3d34", // Deep green
	warning: "#F59E0B", // Amber
	info: "#191016", // Ink

	// Neutral colors
	dark: "#191016",
	light: "#faf6f1",
	gray: "#6f6259",

	// Header colors
	header: {
		topBg: "#d6006e",
		topText: "#FFFFFF",
		bottomBg: "#faf6f1",
		bottomText: "#191016",
		cartButton: "#191016",
		cartButtonText: "#FFFFFF",
		cartBadge: "#d6006e",
		cartBadgeText: "#FFFFFF",
		phoneButton: "#191016",
		phoneButtonText: "#FFFFFF",
		navHover: "#d6006e",
	},

	// Footer colors
	footer: {
		bg: "#faf6f1",
		text: "#191016",
		link: "#191016",
		linkHover: "#d6006e",
		socialButton: "#191016",
		socialButtonHover: "#d6006e",
		socialIcon: "#FFFFFF",
	},

	// Product colors
	product: {
		cardBg: "#FFFFFF",
		cardBorder: "#191016",
		discountTagBg: "#d6006e",
		discountTagText: "#FFFFFF",
		addToCartButton: "#191016",
		addToCartButtonHover: "#d6006e",
		price: "#191016",
		salePrice: "#d6006e",
	},
};
