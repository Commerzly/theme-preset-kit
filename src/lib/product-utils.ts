import { placeholderImage } from "./constant";

// =============================================================================
// PRODUCT UTILITY FUNCTIONS
// =============================================================================

// Parse comma-separated image string to array
export const getImageArray = (thumbnail: string): string[] => {
	// Handle image array parsing
	try {
		if (!thumbnail) return [];
		return thumbnail.split(",").map(img => img.trim()).filter(img => img);
	} catch {
		return thumbnail ? [thumbnail] : [];
	}
};

// Convert HTML entities in product names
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

// Format numbers with commas
export const numberWithCommas = (x: number | string): string => {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Parse product variations format - "Size:L,Color:Red" to object
export const parseProductVariations = (variations: string): Record<string, string> => {
	if (!variations) return {};
	
	try {
		const result: Record<string, string> = {};
		const pairs = variations.split(",");
		
		pairs.forEach(pair => {
			const [key, value] = pair.split(":");
			if (key && value) {
				result[key.trim()] = value.trim();
			}
		});
		
		return result;
	} catch {
		return {};
	}
};

// Check if device is mobile
export const isMobile = (): boolean => {
	return window.innerWidth <= 768;
};

// Create WhatsApp message URL
export const createWhatsAppMessage = (
	phoneNumber: string,
	productName: string,
	productUrl?: string
): string => {
	const message = productUrl 
		? `Hi, I'm interested in ${productName}. ${productUrl}`
		: `Hi, I'm interested in ${productName}`;
	
	const encodedMessage = encodeURIComponent(message);
	return `https://wa.me/${phoneNumber.replace(/[^\d]/g, '')}?text=${encodedMessage}`;
};

// Convert font sizes in HTML content  
export const convertFontSize = (htmlContent: string, scaleFactor = 1): string => {
	if (!htmlContent) return "";
	
	return htmlContent.replace(
		/font-size:\s*(\d+(?:\.\d+)?)px/g,
		(match, size) => {
			const newSize = Math.round(parseFloat(size) * scaleFactor);
			return `font-size: ${newSize}px`;
		}
	);
};

// Mock animation function for cart
export const toCartAnimation = () => {
	// This would trigger cart animation in the actual app
	console.log("Cart animation triggered");
};

// Mock toast function
export const toastMe = (message: string, type: "success" | "error" | "info" = "info") => {
	// This would show toast notification in the actual app
	console.log(`Toast: ${type} - ${message}`);
};

// Mock navigation to login
export const toLoginPage = () => {
	// This would navigate to login page in the actual app
	console.log("Navigate to login page");
};

// Calculate discount percentage
export const calculateDiscountPercentage = (originalPrice: number, discountedPrice: number): number => {
	if (!originalPrice || originalPrice <= discountedPrice) return 0;
	return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};

// Format currency with symbol
export const formatPrice = (amount: number, currencySymbol = "৳"): string => {
	return `${currencySymbol}${numberWithCommas(amount)}`;
};

// Get product image with fallback
export const getProductImage = (imageUrl?: string): string => {
	return imageUrl && imageUrl.trim() !== "" ? imageUrl : placeholderImage;
};

// Check if product is in stock
export const isProductInStock = (stockQuantity?: number | string): boolean => {
	const stock = typeof stockQuantity === "string" ? parseInt(stockQuantity) : stockQuantity;
	return stock !== undefined && stock > 0;
};

// Generate product SKU
export const generateProductSku = (productName: string, attributes?: string[]): string => {
	const cleanName = productName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 6).toUpperCase();
	const timestamp = Date.now().toString().slice(-4);
	const attrSuffix = attributes?.length ? attributes.join("").replace(/[^a-zA-Z0-9]/g, "").substring(0, 2).toUpperCase() : "";
	
	return `${cleanName}${timestamp}${attrSuffix}`;
};