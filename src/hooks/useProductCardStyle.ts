"use client";

import { useMemo } from "react";
import { useThemeSettings } from "@/stores/shop-store";
import { darkenColor, getContrastTextColor } from "@/lib/color-utils";

/**
 * Product-card style contract.
 *
 * One set of keys, resolved in two layers:
 *   1. per-section  — the widget's own `settings` (builder: Product card style)
 *   2. theme-wide   — `theme-settings.settings.productSettings` (builder: Appearance)
 *
 * A key that is set nowhere stays `undefined` on purpose: the theme then keeps
 * its own hand-authored look instead of being flattened to a generic default.
 * Every card therefore applies these as *optional* inline overrides, e.g.
 *   style={{ backgroundColor: cardStyle.card.bg }}
 * which is a no-op when undefined and beats the Tailwind class when set.
 */
export const PRODUCT_CARD_STYLE_KEYS = [
	"cardBgColor",
	"cardBorderColor",
	"titleColor",
	"priceColor",
	"salePriceColor",
	"addToCartBgColor",
	"addToCartTextColor",
	"buyNowBgColor",
	"buyNowTextColor",
	"discountTagBgColor",
	"discountTagTextColor",
] as const;

export type ProductCardStyleKey = (typeof PRODUCT_CARD_STYLE_KEYS)[number];
export type ProductCardStyleSettings = Partial<
	Record<ProductCardStyleKey, string>
>;

export interface ResolvedProductCardStyle {
	card: { bg?: string; border?: string };
	title: { color?: string };
	price: { color?: string; saleColor?: string };
	addToCart: { bg?: string; text?: string; hoverBg?: string };
	buyNow: { bg?: string; text?: string; hoverBg?: string };
	discountTag: { bg?: string; text?: string };
}

const clean = (v: unknown): string | undefined => {
	const s = typeof v === "string" ? v.trim() : "";
	return s ? s : undefined;
};

/**
 * @param settings the widget's `settings` object (per-section override layer).
 */
export function useProductCardStyle(
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	settings?: Record<string, any> | null
): ResolvedProductCardStyle {
	const themeSettings = useThemeSettings();

	return useMemo(() => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const themeData: Record<string, any> =
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			(themeSettings as any)?.settings || themeSettings || {};
		const global = themeData.productSettings || {};
		const local = settings || {};

		const pick = (key: ProductCardStyleKey): string | undefined =>
			clean(local[key]) ?? clean(global[key]);

		// Legacy alias: the widget schema shipped `discountTagBGColor` (capital BG)
		// before this contract existed. Honor it so old pages keep their tag color.
		const discountBg =
			pick("discountTagBgColor") ??
			clean(local.discountTagBGColor) ??
			clean(global.discountTagBGColor);
		const discountText =
			pick("discountTagTextColor") ??
			clean(local.discountTagTextColor) ??
			clean(global.discountTagTextColor);

		const button = (bg?: string, text?: string) => ({
			bg,
			text: text ?? (bg ? getContrastTextColor(bg) : undefined),
			hoverBg: bg ? darkenColor(bg, 15) : undefined,
		});

		return {
			card: { bg: pick("cardBgColor"), border: pick("cardBorderColor") },
			title: { color: pick("titleColor") },
			price: {
				color: pick("priceColor"),
				saleColor: pick("salePriceColor"),
			},
			addToCart: button(
				pick("addToCartBgColor"),
				pick("addToCartTextColor")
			),
			buyNow: button(pick("buyNowBgColor"), pick("buyNowTextColor")),
			discountTag: { bg: discountBg, text: discountText },
		};
	}, [themeSettings, settings]);
}
