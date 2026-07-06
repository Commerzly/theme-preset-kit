// Custom widgets of this theme — name → component map. The storefront's
// integrate script turns this into its per-theme widget map; keys MUST match
// each widget.json "name".
import Hero from "./x-renger-hero";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const themeWidgets: Record<string, any> = {
	"x-renger-hero": Hero,
};

export default themeWidgets;
