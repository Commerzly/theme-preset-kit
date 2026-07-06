// =============================================================================
// TYPES
// =============================================================================

export interface HeroLink {
	url?: string;
	urlType?: string;
	hyperLinkText?: string;
}

export interface HeroImage {
	image: string;
	title?: string;
	description?: string;
	link?: HeroLink;
}

export interface SectionHeaderType {
	title?: string;
	linkTitle?: string;
	link?: string;
}

export interface HeroSettings {
	width?: number;
	height?: number;
	containerType?: "full" | "container";
	objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";
	autoplay?: boolean;
	autoplayDelay?: number;
	showPagination?: boolean;
	showNavigation?: boolean;
}

export interface WidgetSectionProps {
	widget?: {
		id?: string;
		data?: {
			settings?: HeroSettings;
			images?: HeroImage[];
		};
		className?: string;
	};
	pageType?: string;
}

export interface HeroSlideProps {
	image: HeroImage;
	index: number;
	settings: HeroSettings;
	onSlideClick: (image: HeroImage) => void;
}

export interface HeroSectionProps {
	// Data
	images: HeroImage[];
	sectionHeader?: SectionHeaderType;
	settings: HeroSettings;

	// Layout
	sectionStyles: React.CSSProperties;
	containerClasses: string;
	sectionClasses: string;

	// Carousel options
	carouselOptions: any;
	windowWidth: number;

	// Actions
	onSlideClick: (image: HeroImage) => void;
}
