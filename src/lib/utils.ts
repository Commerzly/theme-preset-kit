import { MediaSize, S3BucketTypes } from "../types/media";
import { envs, placeholderImage } from "./constant";

// Helper function to get page route - you'd implement this based on your routing logic
export const getPageRoute = (type: string, url: string): string => {
	switch (type) {
		case "category":
			return `/category/${url}`;
		case "product":
			return `/product/${url}`;
		case "page":
			return `/page/${url}`;
		default:
			return url || "#";
	}
};

/**
 * get S3 bucket image url
 * @param slug - image endpoint
 * @param type - s3 bucket type
 * @returns full image path
 * @author Azher Uddin <https://github.com/AzherUddin617>
 * @date 2022-09-03 23:31:47
 */
export const getS3ImageUrl = (
	slug: string,
	type: S3BucketTypes = "BASE",
	size?: MediaSize
) => {
	return slug;
	if (!slug || slug?.trim() === "") return placeholderImage;
	let sizePath = "";
	if (size) sizePath = `${size}/`;

	switch (type) {
		case "BASE":
			return envs.s3Base + slug;
		case "MEDIA":
			// return envs.s3Media + sizePath + slug;
			const modifiedPath = slug.replace("/media/", `/media/${sizePath}`);
			return envs.s3Media + modifiedPath;
	}
};

export const getImageArray = (thumbnail: string): string[] => {
	// Handle image array parsing
	try {
		if (!thumbnail) return [];
		return thumbnail
			.split(",")
			.map((img) => img.trim())
			.filter((img) => img);
	} catch {
		return thumbnail ? [thumbnail] : [];
	}
};

export const convertNameChar = (name: string): string => {
	// Handle special characters in product names and HTML entities
	if (!name) return "";
	return name
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
};
