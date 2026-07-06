// Types
export interface CarouselBreakpoints {
	[key: number]: {
		slidesPerView: number;
		spaceBetween?: number;
	};
}

export interface CarouselOptions {
	slidesPerView?: number;
	spaceBetween?: number;
	breakpoints?: CarouselBreakpoints;
	loop?: boolean;
	autoplay?:
		| boolean
		| {
				delay?: number;
				stopOnInteraction?: boolean;
				stopOnMouseEnter?: boolean;
		  };
	dragFree?: boolean;
	containScroll?: "trimSnaps" | "keepSnaps" | false;
	align?: "start" | "center" | "end";
	skipSnaps?: boolean;
	direction?: "ltr" | "rtl";
	// Grid options
	grid?: {
		rows: number;
		fill?: "row" | "column";
	};
	// Pagination
	pagination?: {
		clickable?: boolean;
		dynamicBullets?: boolean;
		hideOnSingleSlide?: boolean;
	};
	// Navigation
	navigation?: {
		enabled?: boolean;
		hideOnSingleSlide?: boolean;
	};
}

export interface CarouselProps {
	children: React.ReactNode[];
	options?: CarouselOptions;
	className?: string;
	containerClassName?: string;
	slideClassName?: string;
	windowWidth?: number;
}
