// =============================================================================
// TYPES
// =============================================================================

export interface VideoSettings {
	width?: number;
	height?: number;
	mobileHeight?: number;
	fullvh?: boolean;
	containerType?: "full" | "container";
	py?: number;
	overlay?: boolean;
	overlayOpacity?: number;
	autoplay?: boolean;
	loop?: boolean;
	muted?: boolean;
	controls?: boolean;
}

export interface Widget {
	id?: string;
	className?: string;
}

export interface VideoPlayerConfig {
	youtube?: {
		playerVars?: {
			autoplay?: number;
			controls?: number;
			loop?: number;
			disablekb?: number;
			modestbranding?: number;
			showinfo?: number;
			playsinline?: number;
		};
		embedOptions?: {
			autoplay?: boolean;
			controls?: number;
			modestbranding?: number;
			showinfo?: number;
		};
	};
}

export interface VideoContainerProps {
	// Data
	src: string;
	videoSources?: string[]; // Array of video URLs for multiple videos
	settings: VideoSettings;
	widget?: Widget;

	// Video state
	isPlaying: boolean | undefined;
	isIntersecting: boolean;
	dimensions: { width: number; height: number };

	// Layout
	containerClasses: string;
	videoContainerClasses: string;
	videoStyles: React.CSSProperties;
	containerStyles: React.CSSProperties;

	// Config
	playerConfig: VideoPlayerConfig;

	// Actions
	onVideoReady: () => void;
	onVideoStart: () => void;
	onVideoEnd: () => void;
	onVideoError: (error: any) => void;
}
