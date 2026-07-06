// =============================================================================
// PRODUCT ROW SLIDER WITH EMBLA CAROUSEL
// =============================================================================

import React, { useMemo } from 'react';
import { ProductRowSliderProps } from "../../types/product-slider";
import { useWindowSize } from "../../hooks/useWindowSize";
import Carousel from "../embla-carousel";
import ProductRowSkeleton from "./product-row-skeleton";

// Mock ProductCardContainer for theme preview
const ProductCardContainer = ({ productV2, type, settings, className, ...props }: any) => (
	<div className={`bg-white rounded-lg shadow-soft border border-gray-200 hover:shadow-medium transition-all duration-200 p-4 ${className || ''}`}>
		<div className="aspect-square bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
		<div className="space-y-2">
			<div className="h-4 bg-gray-200 rounded animate-pulse"></div>
			<div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
			<div className="h-4 bg-primary-200 rounded w-1/2 animate-pulse"></div>
		</div>
	</div>
);

// Product Row Slider Component
const ProductRowSlider = ({
	products = [],
	loading,
	settings,
	colLimit = 5,
	animated = false,
	uid = "uid",
	onProductClick,
}: ProductRowSliderProps) => {
	const { width: windowWidth } = useWindowSize();

	// Generate unique ID for navigation
	const uniqueId = useMemo(
		() => Math.random().toString(36).substring(7) + "-" + uid,
		[uid]
	);

	// Carousel options for product slider
	const carouselOptions = {
		slidesPerView: 2,
		spaceBetween: 8,
		breakpoints: {
			500: { slidesPerView: 2, spaceBetween: 12 },
			800: { slidesPerView: Math.min(colLimit - 1, 3), spaceBetween: 12 },
			1200: { slidesPerView: colLimit, spaceBetween: 12 },
		},
		loop: false,
		autoplay: settings?.autoplay
			? {
					delay: settings?.delay || 3500,
					stopOnInteraction: false,
					stopOnMouseEnter: true,
			  }
			: false,
		navigation: {
			enabled: true,
			hideOnSingleSlide: true,
		},
		dragFree: false,
		containScroll: "trimSnaps" as const,
	};

	return (
		<div className="relative">
			<Carousel
				key={uniqueId}
				options={carouselOptions}
				windowWidth={windowWidth}
				className="product-row-slider">
				{products.map((product, i) => (
					<div
						key={animated ? product.p_id + "-" + i : i}
						className={
							animated
								? "transform transition-transform hover:scale-105"
								: ""
						}>
						<ProductCardContainer
							version="v2"
							productV2={product}
							type="lg"
							settings={settings}
							className="h-full"
						/>
					</div>
				))}
			</Carousel>

			{loading && <ProductRowSkeleton />}
		</div>
	);
};

export default ProductRowSlider;