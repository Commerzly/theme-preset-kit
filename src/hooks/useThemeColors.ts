"use client";

import { useMemo } from "react";
import { useShopConfig, useThemeSettings } from "@/stores/shop-store";
import {
	getContrastTextColor,
	darkenColor,
	addAlpha,
} from "@/lib/color-utils";
import {
	ResolvedThemeColors,
	DEFAULT_COLORS,
	ShopColorSettings,
	ThemeColorSettings,
} from "@/types/color-settings";

/**
 * useThemeColors Hook
 *
 * Central hook for accessing theme colors throughout the application.
 * Resolves colors with the following priority:
 * 1. Shop-level settings (highest priority - shop.settings.colors)
 * 2. Theme-level settings (theme-settings.json from S3)
 * 3. Default fallback colors (lowest priority)
 *
 * @returns ResolvedThemeColors - Complete set of resolved theme colors
 *
 * @example
 * ```tsx
 * const colors = useThemeColors();
 *
 * // Use in component
 * <button style={{ backgroundColor: colors.primary }}>
 *   Click Me
 * </button>
 *
 * // Access nested colors
 * <header style={{ backgroundColor: colors.header.topBg }}>
 *   Header Content
 * </header>
 * ```
 */
export function useThemeColors(): ResolvedThemeColors {
	const shopConfig = useShopConfig();
	const themeSettings = useThemeSettings();

	const colors = useMemo(() => {
		// Extract shop-level colors from settings
		const shopColors: ShopColorSettings = shopConfig?.settings?.colors || {};

		// Extract theme-level colors from theme settings
		// Theme settings from S3 have structure: { settings: { primaryColor, secondaryColor, headerSettings, ... } }
		const themeSettingsData = (themeSettings as any)?.settings || themeSettings || {};
		const themeColors: ThemeColorSettings = themeSettingsData;
		const globalColors = themeColors.globalColors || {};
		const buttonColors = themeColors.buttonColors || {};
		const headerSettings = themeColors.headerSettings || {};
		const footerSettings = themeColors.footerSettings || {};
		const productSettings = themeColors.productSettings || {};

		// Debug logging (remove after verification)
		// if (typeof window !== "undefined") {
		// 	console.log("🎨 Color System Debug:", {
		// 		shopColors,
		// 		themeSettingsData,
		// 		globalColors,
		// 		buttonColors,
		// 		primaryColorFromSettings: (themeSettingsData as any)?.primaryColor,
		// 		secondaryColorFromSettings: (themeSettingsData as any)?.secondaryColor,
		// 		hasShopConfig: !!shopConfig,
		// 		hasThemeSettings: !!themeSettings,
		// 	});
		// }

		// Helper function to resolve color with priority
		const resolveColor = (
			shopColor?: string,
			themeColor?: string,
			defaultColor?: string
		): string => {
			return shopColor || themeColor || defaultColor || "";
		};

		// First, resolve base colors
		// Check for primaryColor/secondaryColor directly in settings (S3 format)
		const primaryColor = themeSettings?.primaryColor || DEFAULT_COLORS.primary;
		const primaryHoverColor = themeSettings?.primaryHoverColor || DEFAULT_COLORS.primaryHover;

		// Build resolved colors object
		const resolved: ResolvedThemeColors = {
			// Primary colors (priority: shop > theme > default)
			primary: primaryColor,
			primaryHover: primaryHoverColor,
			primaryText: resolveColor(
				undefined,
				buttonColors.primaryText,
				DEFAULT_COLORS.primaryText
			),

			// Secondary colors
			secondary: resolveColor(
				shopColors.secondary,
				(themeSettingsData as any)?.secondaryColor || globalColors.secondary || buttonColors.secondary,
				DEFAULT_COLORS.secondary
			),
			secondaryHover: resolveColor(
				undefined,
				buttonColors.secondaryHover,
				DEFAULT_COLORS.secondaryHover
			),
			secondaryText: resolveColor(
				undefined,
				buttonColors.secondaryText,
				DEFAULT_COLORS.secondaryText
			),

			// Semantic colors
			accent: resolveColor(
				shopColors.accent,
				globalColors.accent,
				DEFAULT_COLORS.accent
			),
			danger: resolveColor(
				shopColors.danger,
				globalColors.danger || buttonColors.danger,
				DEFAULT_COLORS.danger
			),
			dangerHover: resolveColor(
				undefined,
				buttonColors.dangerHover,
				DEFAULT_COLORS.dangerHover
			),
			success: resolveColor(
				shopColors.success,
				globalColors.success,
				DEFAULT_COLORS.success
			),
			warning: resolveColor(
				shopColors.warning,
				globalColors.warning,
				DEFAULT_COLORS.warning
			),
			info: resolveColor(
				shopColors.info,
				globalColors.info,
				DEFAULT_COLORS.info
			),

			// Neutral colors
			dark: resolveColor(
				shopColors.dark,
				undefined,
				DEFAULT_COLORS.dark
			),
			light: resolveColor(
				shopColors.light,
				undefined,
				DEFAULT_COLORS.light
			),
			gray: DEFAULT_COLORS.gray,

			// Header colors
			header: {
				topBg: resolveColor(
					undefined,
					headerSettings.topBgColor,
					DEFAULT_COLORS.header.topBg
				),
				topText: resolveColor(
					undefined,
					headerSettings.topTextColor,
					DEFAULT_COLORS.header.topText
				),
				bottomBg: resolveColor(
					undefined,
					headerSettings.bottomBgColor,
					DEFAULT_COLORS.header.bottomBg
				),
				bottomText: resolveColor(
					undefined,
					headerSettings.bottomTextColor,
					DEFAULT_COLORS.header.bottomText
				),
				cartButton: resolveColor(
					undefined,
					headerSettings.cartButtonColor,
					primaryColor // Use pre-resolved primary
				),
				cartButtonText: resolveColor(
					undefined,
					headerSettings.cartButtonTextColor,
					DEFAULT_COLORS.header.cartButtonText
				),
				cartBadge: resolveColor(
					undefined,
					headerSettings.cartBadgeColor,
					DEFAULT_COLORS.header.cartBadge
				),
				cartBadgeText: resolveColor(
					undefined,
					headerSettings.cartBadgeTextColor,
					DEFAULT_COLORS.header.cartBadgeText
				),
				phoneButton: resolveColor(
					undefined,
					headerSettings.phoneButtonColor,
					DEFAULT_COLORS.header.phoneButton
				),
				phoneButtonText: resolveColor(
					undefined,
					headerSettings.phoneButtonTextColor,
					DEFAULT_COLORS.header.phoneButtonText
				),
				navHover: resolveColor(
					undefined,
					headerSettings.navHoverColor,
					primaryHoverColor // Use pre-resolved primaryHover
				),
			},

			// Footer colors
			footer: {
				bg: resolveColor(
					undefined,
					footerSettings.bgColor,
					DEFAULT_COLORS.footer.bg
				),
				text: resolveColor(
					undefined,
					footerSettings.fontColor,
					DEFAULT_COLORS.footer.text
				),
				link: resolveColor(
					undefined,
					footerSettings.linkColor,
					DEFAULT_COLORS.footer.link
				),
				linkHover: resolveColor(
					undefined,
					footerSettings.linkHoverColor,
					DEFAULT_COLORS.footer.linkHover
				),
				socialButton: resolveColor(
					undefined,
					footerSettings.socialButtonColor,
					DEFAULT_COLORS.footer.socialButton
				),
				socialButtonHover: resolveColor(
					undefined,
					footerSettings.socialButtonHoverColor,
					DEFAULT_COLORS.footer.socialButtonHover
				),
				socialIcon: resolveColor(
					undefined,
					footerSettings.socialIconColor,
					DEFAULT_COLORS.footer.socialIcon
				),
			},

			// Product colors
			product: {
				cardBg: resolveColor(
					undefined,
					productSettings.cardBgColor,
					DEFAULT_COLORS.product.cardBg
				),
				cardBorder: resolveColor(
					undefined,
					productSettings.cardBorderColor,
					DEFAULT_COLORS.product.cardBorder
				),
				discountTagBg: resolveColor(
					undefined,
					productSettings.discountTagBgColor,
					primaryColor // Use pre-resolved primary
				),
				discountTagText: resolveColor(
					undefined,
					productSettings.discountTagTextColor,
					DEFAULT_COLORS.product.discountTagText
				),
				addToCartButton: resolveColor(
					undefined,
					productSettings.addToCartButtonColor,
					primaryColor // Use pre-resolved primary
				),
				addToCartButtonHover: resolveColor(
					undefined,
					productSettings.addToCartButtonHoverColor,
					primaryHoverColor // Use pre-resolved primaryHover
				),
				price: resolveColor(
					undefined,
					productSettings.priceColor,
					DEFAULT_COLORS.product.price
				),
				salePrice: resolveColor(
					undefined,
					productSettings.salePriceColor,
					DEFAULT_COLORS.product.salePrice
				),
			},
		};

		return resolved;
	}, [shopConfig, themeSettings]);

	return colors;
}

/**
 * Helper hook to get only primary colors (most commonly used)
 * @returns Object with primary, secondary, accent, danger colors
 */
export function usePrimaryColors() {
	const colors = useThemeColors();

	return useMemo(
		() => ({
			primary: colors.primary,
			primaryHover: colors.primaryHover,
			secondary: colors.secondary,
			secondaryHover: colors.secondaryHover,
			accent: colors.accent,
			danger: colors.danger,
			dangerHover: colors.dangerHover,
		}),
		[colors]
	);
}

/**
 * Helper hook to get only header colors
 * @returns Object with all header colors
 */
export function useHeaderColors() {
	const colors = useThemeColors();
	return colors.header;
}

/**
 * Helper hook to get only footer colors
 * @returns Object with all footer colors
 */
export function useFooterColors() {
	const colors = useThemeColors();
	return colors.footer;
}

/**
 * Helper hook to get only product colors
 * @returns Object with all product-related colors
 */
export function useProductColors() {
	const colors = useThemeColors();
	return colors.product;
}

/**
 * Hook for button-specific colors with auto-calculated contrast and hover states
 * Returns ready-to-use button styles for Add to Cart and Buy Now buttons
 *
 * @example
 * ```tsx
 * const buttonColors = useButtonColors();
 *
 * // Buy Now button
 * <button style={{
 *   backgroundColor: buttonColors.buyNow.bg,
 *   color: buttonColors.buyNow.text,
 * }}>Buy Now</button>
 *
 * // Add to Cart button
 * <button style={{
 *   backgroundColor: buttonColors.addToCart.bg,
 *   color: buttonColors.addToCart.text,
 * }}>Add to Cart</button>
 * ```
 */
export function useButtonColors() {
	const colors = useThemeColors();
	const themeSettings = useThemeSettings();

	return useMemo(() => {
		const primary = themeSettings?.primaryColor || colors.primary;
		const secondary = themeSettings?.secondaryColor || colors.secondary;
		const bg = themeSettings?.bgColor || colors.accent;

		return {
			// Buy Now button (Primary CTA)
			buyNow: {
				bg: primary,
				text: getContrastTextColor(primary),
				hoverBg: darkenColor(primary, 15),
				border: primary,
			},

			// Add to Cart button (Secondary CTA - filled)
			addToCart: {
				bg: secondary,
				text: getContrastTextColor(secondary),
				hoverBg: darkenColor(secondary, 15),
				border: secondary,
			},

			// Add to Cart button (Outline variant)
			addToCartOutline: {
				bg: "transparent",
				text: primary,
				hoverBg: addAlpha(primary, 0.1),
				border: primary,
			},

			// Generic primary style
			primary: {
				bg: primary,
				text: getContrastTextColor(primary),
				hoverBg: darkenColor(primary, 15),
			},

			// Generic secondary style
			secondary: {
				bg: secondary,
				text: getContrastTextColor(secondary),
				hoverBg: darkenColor(secondary, 15),
			},

			// Raw colors for custom use (gradients, etc.)
			raw: {
				primary,
				secondary,
				bg,
				primaryHover: darkenColor(primary, 15),
				secondaryHover: darkenColor(secondary, 15),
			},
		};
	}, [colors, themeSettings]);
}
