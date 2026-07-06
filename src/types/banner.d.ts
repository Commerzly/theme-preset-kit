// =============================================================================
// TYPES
// =============================================================================

export interface BannerLink {
	url?: string;
	urlType?: string;
	hyperLinkText?: string;
}

export interface BannerItem {
	image: string;
	title?: string;
	description?: string;
	link?: BannerLink;
}

export interface BannerSettings {
	col?: number;
	width?: number;
	height?: number;
	gap?: number;
	containerType?: "full" | "container" | "box";
	showButton?: boolean;
	objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down";
	isSlider?: boolean;
	autoplay?: boolean;
	delay?: number;
}

export interface WidgetSectionProps {
	widget?: {
		id?: string;
		data?: {
			settings?: BannerSettings;
			images?: BannerItem[];
		};
		className?: string;
	};
	pageType?: string;
}

export interface BannerCardProps {
	banner: BannerItem;
	index: number;
	settings: BannerSettings;
	isLandingPage: boolean;
	onBannerClick: (banner: BannerItem) => void;
	onBannerButtonClick: (banner: BannerItem) => void;
}

export interface ShowBannersSectionProps {
	// Data
	banners: BannerItem[];
	settings: BannerSettings;
	isLandingPage: boolean;

	// Layout
	gridClasses: string;
	gridStyle: any;
	sectionClasses: string;

	// Actions
	onBannerClick: (banner: BannerItem) => void;
	onBannerButtonClick: (banner: BannerItem) => void;
}
