// =============================================================================
// VIDEO CONTAINER PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import { VideoContainerProps } from "@/types/video";
import React, { Suspense, useState } from "react";
// Lazy load ReactPlayer for better performance
const ReactPlayer = React.lazy(() => import("react-player"));

// Loading Component
const VideoLoading = ({
	dimensions,
}: {
	dimensions: { width: number; height: number };
}) => (
	<div
		className="w-full bg-gray-200 flex items-center justify-center animate-pulse"
		style={{
			height: dimensions.height || 300,
			aspectRatio:
				dimensions.width && dimensions.height
					? dimensions.width / dimensions.height
					: 16 / 9,
		}}>
		<div className="flex flex-col items-center gap-4">
			<div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
			<p className="text-gray-500 text-sm">Loading video...</p>
		</div>
	</div>
);

// Video Overlay Component
const VideoOverlay = ({ opacity }: { opacity: number }) => (
	<div
		className="absolute inset-0 w-full h-full bg-black z-10"
		style={{
			opacity: opacity / 100,
		}}
	/>
);

// Video Error Component
const VideoError = ({ onRetry }: { onRetry: () => void }) => (
	<div className="w-full h-64 bg-gray-100 flex items-center justify-center">
		<div className="text-center">
			<div className="text-gray-500 mb-4">
				<svg
					className="w-16 h-16 mx-auto mb-2"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={1}
						d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
				<p>Failed to load video</p>
			</div>
			<button
				onClick={onRetry}
				className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Main VideoContainer Component
const VideoContainer = ({
	src,
	settings,
	widget,
	isPlaying,
	isIntersecting,
	dimensions,
	containerClasses,
	videoContainerClasses,
	videoStyles,
	containerStyles,
	playerConfig,
	onVideoReady,
	onVideoStart,
	onVideoEnd,
	onVideoError,
	videoRef,
}: VideoContainerProps & {
	videoRef: React.RefObject<HTMLDivElement | null>;
}) => {
	const [hasError, setHasError] = useState(false);
	const [isLoaded, setIsLoaded] = useState(false);

	const handleError = (error: any) => {
		setHasError(true);
		onVideoError(error);
	};

	const handleReady = () => {
		setIsLoaded(true);
		onVideoReady();
	};

	const handleRetry = () => {
		setHasError(false);
		setIsLoaded(false);
	};

	// Don't render if no src
	if (!src) {
		return null;
	}

	return (
		<div className={containerClasses} style={containerStyles}>
			<div
				ref={videoRef}
				className={videoContainerClasses}
				style={videoStyles}>
				{hasError ? (
					<VideoError onRetry={handleRetry} />
				) : (
					<Suspense
						fallback={<VideoLoading dimensions={dimensions} />}>
						<ReactPlayer
							src={src}
							playing={isPlaying && !hasError}
							loop={settings.loop}
							muted={settings.muted}
							controls={settings.controls}
							width="100%"
							height={dimensions.height || "100%"}
							config={{
								...playerConfig,
								youtube: playerConfig.youtube?.playerVars
									? (playerConfig.youtube.playerVars as any)
									: undefined,
							}}
							onReady={handleReady}
							onStart={onVideoStart}
							onEnded={onVideoEnd}
							onError={handleError}
							style={{
								pointerEvents: settings.controls
									? "auto"
									: "none",
							}}
						/>
					</Suspense>
				)}

				{/* Video Overlay */}
				{settings.overlay && !hasError && (
					<VideoOverlay opacity={settings.overlayOpacity || 50} />
				)}

				{/* Loading Indicator */}
				{!isLoaded && !hasError && (
					<div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
						<div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
					</div>
				)}
			</div>
		</div>
	);
};

export default VideoContainer;
