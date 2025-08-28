export const useProductData = () => {
	const formatPrice = (price: number) => {
		return new Intl.NumberFormat("en-BD", {
			style: "currency",
			currency: "BDT",
			minimumFractionDigits: 0,
		})
			.format(price)
			.replace("BDT", "Tk.");
	};

	const numberWithCommas = (num: number) => {
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	};

	const convertNameChar = (name: string) => {
		// Handle special characters in product names
		return name.replace(/[^\w\s]/gi, "");
	};

	const getImageArray = (thumbnail: string) => {
		// Handle image array parsing
		try {
			return thumbnail.split(",");
		} catch {
			return [thumbnail];
		}
	};

	const calculateDiscount = (
		originalPrice: number,
		discountedPrice: number
	) => {
		if (originalPrice <= discountedPrice) return 0;
		return Math.round(
			((originalPrice - discountedPrice) / originalPrice) * 100
		);
	};

	return {
		formatPrice,
		numberWithCommas,
		convertNameChar,
		getImageArray,
		calculateDiscount,
	};
};