// =============================================================================
// SIMPLE CAROUSEL COMPONENT (Theme Preview)
// =============================================================================

"use client";

import React, { useCallback, useState } from "react";
import { CarouselOptions, CarouselProps } from "../types/carousel";

// Navigation Button Component
const CarouselButton = ({
	enabled,
	onClick,
	direction,
	className = "",
}: {
	enabled: boolean;
	onClick: () => void;
	direction: "prev" | "next";
	className?: string;
}) => (
	<button
		className={`absolute top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
			direction === "prev" ? "left-2" : "right-2"
		} ${className}`}
		onClick={onClick}
		disabled={!enabled}
		aria-label={direction === "prev" ? "Previous slide" : "Next slide"}>
		{direction === "prev" ? (
			<svg
				className="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M15 19l-7-7 7-7"
				/>
			</svg>
		) : (
			<svg
				className="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M9 5l7 7-7 7"
				/>
			</svg>
		)}
	</button>
);

// Pagination Dots Component
const CarouselPagination = ({
	slides,
	selectedIndex,
	onDotClick,
	className = "",
}: {
	slides: number[];
	selectedIndex: number;
	onDotClick: (index: number) => void;
	className?: string;
}) => (
	<div className={`flex justify-center space-x-2 mt-4 ${className}`}>
		{slides.map((_, index) => (
			<button
				key={index}
				className={`w-2 h-2 rounded-full transition-colors ${
					index === selectedIndex
						? "bg-blue-600"
						: "bg-gray-300 hover:bg-gray-400"
				}`}
				onClick={() => onDotClick(index)}
				aria-label={`Go to slide ${index + 1}`}
			/>
		))}
	</div>
);

// Hook to calculate responsive options
const useResponsiveOptions = (
	options: CarouselOptions,
	windowWidth: number
) => {
	return React.useMemo(() => {
		if (!options.breakpoints || windowWidth === 0) {
			return {
				slidesPerView: options.slidesPerView || 1,
				spaceBetween: options.spaceBetween || 0,
			};
		}

		// Find the appropriate breakpoint
		const sortedBreakpoints = Object.entries(options.breakpoints)
			.map(([width, config]) => ({ width: parseInt(width), config }))
			.sort((a, b) => b.width - a.width);

		const activeBreakpoint = sortedBreakpoints.find(
			(bp) => windowWidth >= bp.width
		);

		return {
			slidesPerView:
				(activeBreakpoint?.config as any)?.slidesPerView ||
				options.slidesPerView ||
				1,
			spaceBetween:
				(activeBreakpoint?.config as any)?.spaceBetween ||
				options.spaceBetween ||
				0,
		};
	}, [options, windowWidth]);
};

// Main Carousel Component (Simplified for Theme Preview)
const Carousel: React.FC<CarouselProps> = ({
	children,
	options = {},
	className = "",
	containerClassName = "",
	slideClassName = "",
	windowWidth = 0,
}) => {
	const {
		loop = false,
		pagination,
		navigation,
	} = options;

	// Get responsive options
	const { slidesPerView, spaceBetween } = useResponsiveOptions(
		options,
		windowWidth
	);

	const [selectedIndex, setSelectedIndex] = useState(0);
	const totalSlides = React.Children.count(children);
	const maxIndex = Math.max(0, totalSlides - slidesPerView);
	
	const canScrollPrev = selectedIndex > 0;
	const canScrollNext = selectedIndex < maxIndex;

	const scrollPrev = useCallback(() => {
		setSelectedIndex(prev => Math.max(0, prev - 1));
	}, []);

	const scrollNext = useCallback(() => {
		setSelectedIndex(prev => Math.min(maxIndex, prev + 1));
	}, [maxIndex]);

	const scrollTo = useCallback(
		(index: number) => {
			setSelectedIndex(Math.max(0, Math.min(maxIndex, index)));
		},
		[maxIndex]
	);

	// Generate container styles
	const containerStyle: React.CSSProperties = {
		transform: `translateX(-${(selectedIndex * 100) / slidesPerView}%)`,
		transition: 'transform 0.3s ease',
		marginLeft: spaceBetween ? `-${spaceBetween / 2}px` : undefined,
		marginRight: spaceBetween ? `-${spaceBetween / 2}px` : undefined,
	};

	// Generate slide styles
	const slideStyle: React.CSSProperties = {
		flex: `0 0 ${100 / slidesPerView}%`,
		paddingLeft: spaceBetween ? `${spaceBetween / 2}px` : undefined,
		paddingRight: spaceBetween ? `${spaceBetween / 2}px` : undefined,
	};

	return (
		<div className={`carousel-container relative ${className}`}>
			<div
				className={`carousel-viewport overflow-hidden ${containerClassName}`}>
				<div className="carousel-slides flex" style={containerStyle}>
					{React.Children.map(children, (child, index) => (
						<div
							key={index}
							className={`carousel-slide min-w-0 ${slideClassName}`}
							style={slideStyle}>
							{child}
						</div>
					))}
				</div>
			</div>

			{/* Navigation */}
			{navigation?.enabled && !navigation.hideOnSingleSlide && totalSlides > slidesPerView && (
				<>
					<CarouselButton
						enabled={canScrollPrev}
						onClick={scrollPrev}
						direction="prev"
					/>
					<CarouselButton
						enabled={canScrollNext}
						onClick={scrollNext}
						direction="next"
					/>
				</>
			)}

			{/* Pagination */}
			{pagination?.clickable && !pagination.hideOnSingleSlide && totalSlides > slidesPerView && (
				<CarouselPagination
					slides={Array.from({ length: maxIndex + 1 }, (_, i) => i)}
					selectedIndex={selectedIndex}
					onDotClick={scrollTo}
				/>
			)}
		</div>
	);
};

export default Carousel;