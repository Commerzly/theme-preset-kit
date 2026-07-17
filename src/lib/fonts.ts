/**
 * Curated Google Fonts catalogue — the merchant's font picker.
 *
 * Two layers write these values, exactly like the product-card color contract:
 *   1. theme-wide  — `theme-settings.settings.fontSettings.{headingFont,bodyFont}`
 *                    (dashboard: Online Shop → Appearance → Typography)
 *   2. per-section — a widget's `settings.fontFamily` (builder: Layout tab)
 *
 * A font that is set nowhere stays undefined, and the theme keeps its own
 * hand-authored typography. The storefront exposes the theme-wide layer as the
 * CSS vars `--shop-font-heading` / `--shop-font-body`, so a theme's own font
 * constant is written `var(--shop-font-heading, <the theme's own stack>)` — the
 * merchant wins when set, the theme's design survives when not.
 *
 * `value` is the Google family name (what we store, and what we put in the
 * Google Fonts URL). Keep this list in sync with the copies in app 11
 * (src/lib/builder/fonts.ts) and the theme kit — it is a merchant-facing
 * contract, not an implementation detail.
 */
export interface FontOption {
	/** Google family name — the stored value. */
	value: string;
	/** Shown in the picker. */
	label: string;
	/** Full CSS stack, including the fallback. */
	stack: string;
	/** Weights requested from Google. */
	weights: string;
	/** Latin-only families cannot render Bengali — flagged for the picker. */
	bengali?: boolean;
}

export const FONT_CATALOG: FontOption[] = [
	// Sans — UI / body
	{ value: "Inter", label: "Inter", stack: "'Inter', sans-serif", weights: "300;400;500;600;700" },
	{ value: "Roboto", label: "Roboto", stack: "'Roboto', sans-serif", weights: "300;400;500;700" },
	{ value: "Open Sans", label: "Open Sans", stack: "'Open Sans', sans-serif", weights: "300;400;600;700" },
	{ value: "Lato", label: "Lato", stack: "'Lato', sans-serif", weights: "300;400;700;900" },
	{ value: "Montserrat", label: "Montserrat", stack: "'Montserrat', sans-serif", weights: "300;400;500;600;700;800" },
	{ value: "Poppins", label: "Poppins", stack: "'Poppins', sans-serif", weights: "300;400;500;600;700" },
	{ value: "Nunito", label: "Nunito", stack: "'Nunito', sans-serif", weights: "300;400;600;700;800" },
	{ value: "Work Sans", label: "Work Sans", stack: "'Work Sans', sans-serif", weights: "300;400;500;600;700" },
	{ value: "DM Sans", label: "DM Sans", stack: "'DM Sans', sans-serif", weights: "400;500;700" },
	{ value: "Plus Jakarta Sans", label: "Plus Jakarta Sans", stack: "'Plus Jakarta Sans', sans-serif", weights: "300;400;500;600;700;800" },
	{ value: "Manrope", label: "Manrope", stack: "'Manrope', sans-serif", weights: "300;400;500;600;700;800" },
	{ value: "Rubik", label: "Rubik", stack: "'Rubik', sans-serif", weights: "300;400;500;600;700" },
	{ value: "Archivo", label: "Archivo", stack: "'Archivo', sans-serif", weights: "300;400;500;600;700;800" },
	{ value: "Barlow", label: "Barlow", stack: "'Barlow', sans-serif", weights: "300;400;500;600;700" },
	{ value: "Oswald", label: "Oswald", stack: "'Oswald', sans-serif", weights: "300;400;500;600;700" },

	// Serif — headings / editorial
	{ value: "Playfair Display", label: "Playfair Display", stack: "'Playfair Display', serif", weights: "400;500;600;700;800;900" },
	{ value: "Lora", label: "Lora", stack: "'Lora', serif", weights: "400;500;600;700" },
	{ value: "Merriweather", label: "Merriweather", stack: "'Merriweather', serif", weights: "300;400;700;900" },
	{ value: "Cormorant Garamond", label: "Cormorant Garamond", stack: "'Cormorant Garamond', serif", weights: "300;400;500;600;700" },
	{ value: "Libre Baskerville", label: "Libre Baskerville", stack: "'Libre Baskerville', serif", weights: "400;700" },
	{ value: "EB Garamond", label: "EB Garamond", stack: "'EB Garamond', serif", weights: "400;500;600;700;800" },
	{ value: "Crimson Text", label: "Crimson Text", stack: "'Crimson Text', serif", weights: "400;600;700" },

	// Bengali-capable — a Latin-only family renders বাংলা in a fallback face
	{ value: "Hind Siliguri", label: "Hind Siliguri (বাংলা)", stack: "'Hind Siliguri', sans-serif", weights: "300;400;500;600;700", bengali: true },
	{ value: "Noto Sans Bengali", label: "Noto Sans Bengali (বাংলা)", stack: "'Noto Sans Bengali', sans-serif", weights: "300;400;500;600;700", bengali: true },
	{ value: "Baloo Da 2", label: "Baloo Da 2 (বাংলা)", stack: "'Baloo Da 2', cursive", weights: "400;500;600;700;800", bengali: true },
	{ value: "Tiro Bangla", label: "Tiro Bangla (বাংলা)", stack: "'Tiro Bangla', serif", weights: "400", bengali: true },
];

const byValue = new Map(FONT_CATALOG.map((f) => [f.value, f]));

/** Full CSS stack for a stored family name — `undefined` when unset/unknown. */
export function fontStack(family?: string | null): string | undefined {
	const f = family?.trim();
	if (!f) return undefined;
	return byValue.get(f)?.stack ?? `'${f}', sans-serif`;
}

/**
 * A single Google Fonts stylesheet URL for the given families (deduped, ordered
 * so the href is stable — React dedupes hoisted <link>s by href).
 */
export function googleFontsHref(
	families: (string | null | undefined)[]
): string | undefined {
	const wanted = Array.from(
		new Set(families.map((f) => f?.trim()).filter(Boolean) as string[])
	).sort();
	if (!wanted.length) return undefined;

	const specs = wanted.map((family) => {
		const weights = byValue.get(family)?.weights ?? "400;700";
		return `family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@${weights}`;
	});
	return `https://fonts.googleapis.com/css2?${specs.join("&")}&display=swap`;
}
