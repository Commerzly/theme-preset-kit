// Placeholder image constant.
//
// Must match app-03's own `placeholderImage` ("/placeholder.png"), because after
// integration a theme's imports resolve to the storefront's copy of this module
// — so anything else here is a dev-only illusion that changes on submit.
//
// This previously pointed at an image on unfe.org, an unrelated third-party
// site. Every card and hero built from this kit fetched a foreign file: a
// privacy leak, an availability dependency, and a stranger's artwork flashing
// over the theme's own placeholder. Keep this a local, same-origin path.
export const placeholderImage = "/placeholder.png";

export const envs = {
	baseApi: process.env.NEXT_PUBLIC_API_BASE_URL || "",
	s3Page: process.env.NEXT_PUBLIC_S3_PAGE_BASE_URL || "",
	s3Base: process.env.NEXT_PUBLIC_S3_BASE_URL || "",
	s3Media: process.env.NEXT_PUBLIC_S3_MEDIA_URL || "",

	productsApiVersion: process.env.NEXT_PUBLIC_PRODUCTS_API_VERSION || "",
};