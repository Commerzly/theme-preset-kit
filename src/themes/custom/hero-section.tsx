// =============================================================================
// HERO SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Carousel from "@/components/embla-carousel";
import { getS3ImageUrl } from "@/lib/utils";
import { HeroSectionProps, HeroSettings, HeroSlideProps } from "@/types/hero";
import Image from "next/image";

// Hero Slide Component
const HeroSlide = ({
	image,
	index,
	settings,
	onSlideClick,
}: HeroSlideProps) => {
	const { width = 1920, height = 710, objectFit = "cover" } = settings;

	const handleClick = () => {
		onSlideClick(image);
	};

	return (
		<div className="w-full">
			<button
				onClick={handleClick}
				className={`block w-full ${
					!image.link?.url ? "cursor-default" : "cursor-pointer"
				}`}>
				<Image
					src={getS3ImageUrl(image.image, "MEDIA")}
					alt={`slide ${index}`}
					blurDataURL="https://www.unfe.org/wp-content/uploads/2019/04/SM-placeholder.png"
					placeholder="blur"
					layout="responsive"
					width={width}
					height={height}
					objectFit={objectFit}
					style={{
						aspectRatio: width / height,
						objectFit: objectFit,
					}}
					className="w-full cursor-pointer"
					unoptimized={true}
				/>
			</button>
		</div>
	);
};

// Loading Component
const HeroLoading = ({ settings }: { settings: HeroSettings }) => {
	const { width = 1920, height = 710 } = settings;

	return (
		<div
			className="w-full bg-gray-200 animate-pulse"
			style={{ aspectRatio: width / height }}>
			<div className="w-full h-full flex items-center justify-center">
				<div className="text-gray-400">Loading...</div>
			</div>
		</div>
	);
};

// Main HeroSection Component
const HeroSection = ({
	images,
	sectionHeader,
	settings,
	sectionStyles,
	containerClasses,
	sectionClasses,
	carouselOptions,
	windowWidth,
	onSlideClick,
}: HeroSectionProps) => {
	// Show loading if no images
	if (!images || images.length === 0) {
		return (
			<div className={sectionClasses} style={sectionStyles}>
				<div className={containerClasses}>
					<HeroLoading settings={settings} />
				</div>
			</div>
		);
	}

	return (
		<div className={sectionClasses} style={sectionStyles}>
			<div className={containerClasses}>
				<div className="hero-slider">
					{images.length === 1 ? (
						// Single image - no carousel needed
						<HeroSlide
							image={images[0]}
							index={0}
							settings={settings}
							onSlideClick={onSlideClick}
						/>
					) : (
						// Multiple images - use carousel
						<Carousel
							options={carouselOptions}
							windowWidth={windowWidth}
							className="hero-carousel">
							{images.map((image, index) => (
								<HeroSlide
									key={index}
									image={image}
									index={index}
									settings={settings}
									onSlideClick={onSlideClick}
								/>
							))}
						</Carousel>
					)}
				</div>
			</div>
		</div>
	);
};

export default HeroSection;
