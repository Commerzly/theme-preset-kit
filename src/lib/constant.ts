// Placeholder image constant
export const placeholderImage =
	"https://www.unfe.org/wp-content/uploads/2019/04/SM-placeholder.png";

export const envs = {
	baseApi: process.env.NEXT_PUBLIC_API_BASE_URL || "",
	s3Page: process.env.NEXT_PUBLIC_S3_PAGE_BASE_URL || "",
	s3Base: process.env.NEXT_PUBLIC_S3_BASE_URL || "",
	s3Media: process.env.NEXT_PUBLIC_S3_MEDIA_URL || "",

	productsApiVersion: process.env.NEXT_PUBLIC_PRODUCTS_API_VERSION || "",
};