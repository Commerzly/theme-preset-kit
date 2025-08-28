// =============================================================================
// EMBLA CAROUSEL COMPONENT (Reusable)
// =============================================================================

"use client";

import { CarouselOptions, CarouselProps } from "@/types/carousel";
import type { EmblaOptionsType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import type { UseEmblaCarouselType } from "embla-carousel-react";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import React, { useCallback, useEffect, useState } from "react";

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
				activeBreakpoint?.config.slidesPerView ||
				options.slidesPerView ||
				1,
			spaceBetween:
				activeBreakpoint?.config.spaceBetween ||
				options.spaceBetween ||
				0,
		};
	}, [options, windowWidth]);
};

// Main Carousel Component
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
		autoplay = false,
		dragFree = false,
		containScroll = "trimSnaps",
		align = "start",
		skipSnaps = false,
		direction = "ltr",
		grid,
		pagination,
		navigation,
	} = options;

	// Get responsive options
	const { slidesPerView, spaceBetween } = useResponsiveOptions(
		options,
		windowWidth
	);

	// Prepare Embla options
	const emblaOptions: EmblaOptionsType = {
		loop,
		dragFree,
		containScroll,
		align,
		skipSnaps,
		direction,
	};

	// Prepare plugins with error handling
	const plugins = [];
	try {
		if (autoplay) {
			const autoplayOptions =
				typeof autoplay === "object" ? autoplay : {};
			plugins.push(
				Autoplay({
					delay: autoplayOptions.delay || 4000,
					stopOnInteraction:
						autoplayOptions.stopOnInteraction !== false,
					stopOnMouseEnter:
						autoplayOptions.stopOnMouseEnter !== false,
				})
			);
		}
		plugins.push(WheelGesturesPlugin());
	} catch (error) {
		console.warn("Failed to initialize carousel plugins:", error);
	}

	const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, plugins);
	const [canScrollPrev, setCanScrollPrev] = useState(false);
	const [canScrollNext, setCanScrollNext] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

	// Process children for grid layout
	const processedChildren = React.useMemo(() => {
		if (!grid || grid.rows <= 1) {
			return children;
		}

		const { rows, fill = "row" } = grid;
		const processedSlides = [];

		if (fill === "row") {
			// Fill by rows: [1,2,3], [4,5,6], [7,8,9]
			for (let i = 0; i < children.length; i += rows) {
				const slideItems = children.slice(i, i + rows);
				processedSlides.push(
					<div key={i} className="flex flex-col gap-4">
						{slideItems}
					</div>
				);
			}
		} else {
			// Fill by columns: [1,4,7], [2,5,8], [3,6,9]
			const itemsPerSlide = Math.ceil(children.length / slidesPerView);
			for (let slideIndex = 0; slideIndex < slidesPerView; slideIndex++) {
				const slideItems = [];
				for (let row = 0; row < rows; row++) {
					const itemIndex = slideIndex * rows + row;
					if (itemIndex < children.length) {
						slideItems.push(children[itemIndex]);
					}
				}
				if (slideItems.length > 0) {
					processedSlides.push(
						<div key={slideIndex} className="flex flex-col gap-4">
							{slideItems}
						</div>
					);
				}
			}
		}

		return processedSlides;
	}, [children, grid, slidesPerView]);

	const onSelect = useCallback((emblaApi: UseEmblaCarouselType[1]) => {
		if (!emblaApi) return;

		setSelectedIndex(emblaApi.selectedScrollSnap());
		setCanScrollPrev(emblaApi.canScrollPrev());
		setCanScrollNext(emblaApi.canScrollNext());
	}, []);

	const onInit = useCallback((emblaApi: UseEmblaCarouselType[1]) => {
		if (!emblaApi) return;

		setScrollSnaps(emblaApi.scrollSnapList());
	}, []);

	const scrollPrev = useCallback(() => {
		if (emblaApi) emblaApi.scrollPrev();
	}, [emblaApi]);

	const scrollNext = useCallback(() => {
		if (emblaApi) emblaApi.scrollNext();
	}, [emblaApi]);

	const scrollTo = useCallback(
		(index: number) => {
			if (emblaApi) emblaApi.scrollTo(index);
		},
		[emblaApi]
	);

	useEffect(() => {
		if (!emblaApi) return;

		onInit(emblaApi);
		onSelect(emblaApi);
		emblaApi.on("reInit", onInit);
		emblaApi.on("reInit", onSelect);
		emblaApi.on("select", onSelect);
	}, [emblaApi, onInit, onSelect]);

	// Generate container styles
	const containerStyle = {
		marginLeft: spaceBetween ? `-${spaceBetween / 2}px` : undefined,
		marginRight: spaceBetween ? `-${spaceBetween / 2}px` : undefined,
	};

	// Generate slide styles
	const slideStyle = {
		flex: `0 0 ${100 / slidesPerView}%`,
		paddingLeft: spaceBetween ? `${spaceBetween / 2}px` : undefined,
		paddingRight: spaceBetween ? `${spaceBetween / 2}px` : undefined,
	};

	return (
		<div className={`carousel-container relative ${className}`}>
			<div
				className={`carousel-viewport overflow-hidden ${containerClassName}`}
				ref={emblaRef}>
				<div className="carousel-slides flex" style={containerStyle}>
					{processedChildren.map((child, index) => (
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
			{navigation?.enabled && !navigation.hideOnSingleSlide && (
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
			{pagination?.clickable && !pagination.hideOnSingleSlide && (
				<CarouselPagination
					slides={scrollSnaps}
					selectedIndex={selectedIndex}
					onDotClick={scrollTo}
				/>
			)}
		</div>
	);
};

export default Carousel;