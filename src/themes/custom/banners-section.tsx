// =============================================================================
// BANNERS SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Image from "next/image";
import { getS3ImageUrl } from "src/lib/utils";
import { BannerCardProps, ShowBannersSectionProps } from "src/types/banner";

// Banner Card Component
const BannerCard = ({
	banner,
	index,
	settings,
	isLandingPage,
	onBannerClick,
	onBannerButtonClick,
}: BannerCardProps) => {
	const {
		width = 800,
		height = 800,
		showButton = false,
		objectFit = "contain",
	} = settings;

	const bannerClasses = `relative transition-shadow duration-[400ms] hover:shadow-lg ${
		!showButton && banner.title ? "rounded-lg overflow-hidden" : ""
	}`;

	const handleClick = () => {
		onBannerClick(banner);
	};

	const handleButtonClick = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		onBannerButtonClick(banner);
	};

	const bannerContent = (
		<>
			<Image
				src={getS3ImageUrl(banner.image) || ""}
				alt={banner.link?.hyperLinkText || "Banner"}
				blurDataURL="https://www.unfe.org/wp-content/uploads/2019/04/SM-placeholder.png"
				placeholder="blur"
				layout="responsive"
				width={width}
				height={height}
				unoptimized={true}
				objectFit={objectFit}
				style={{
					aspectRatio: width / height,
					objectFit: objectFit,
				}}
			/>

			{showButton ? (
				<div className="absolute left-0 top-0 w-full h-full z-50 pl-2 sm:pl-[5%] pr-2 flex flex-col justify-center items-start bg-black/50">
					<p className="text-xs md:text-sm xl:text-base font-semibold text-white/95 uppercase mb-1 md:mb-2">
						{banner.title}
					</p>
					<h3 className="text-xl sm:text-2xl xl:text-4xl font-bold text-white capitalize mb-4 md:mb-6">
						{banner.description}
					</h3>
					<button
						className="py-1 md:py-[9px] px-3 md:px-[28px] inline-block rounded-sm md:rounded-lg bg-blue-600 text-white text-xs md:text-base font-medium hover:bg-blue-700 transition-colors"
						onClick={handleButtonClick}>
						<p>
							{isLandingPage
								? "Buy Now"
								: banner.link?.hyperLinkText || "View All"}
						</p>
					</button>
				</div>
			) : (
				banner.title && (
					<p className="text-center text-lg md:text-xl font-bold py-2 bg-white">
						{banner.title}
					</p>
				)
			)}
		</>
	);

	return (
		<div
			className={bannerClasses}
			key={index}
			title={banner.link?.hyperLinkText}>
			{isLandingPage && showButton ? (
				bannerContent
			) : (
				<button
					onClick={handleClick}
					className={`block w-full ${
						!banner.link ? "cursor-default" : "cursor-pointer"
					}`}>
					{bannerContent}
				</button>
			)}
		</div>
	);
};

// Main ShowBannersSection Component
const ShowBannersSection = ({
	banners,
	settings,
	isLandingPage,
	gridClasses,
	gridStyle,
	sectionClasses,
	onBannerClick,
	onBannerButtonClick,
}: ShowBannersSectionProps) => {
	const { containerType = "container", gap = 16 } = settings;

	return (
		<div className={sectionClasses}>
			<div
				className={containerType === "full" ? "" : "container mx-auto"}>
				<div className={gridClasses} style={{ gap: `${gap}px` }}>
					{banners.map((banner, index) => (
						<BannerCard
							key={index}
							banner={banner}
							index={index}
							settings={settings}
							isLandingPage={isLandingPage}
							onBannerClick={onBannerClick}
							onBannerButtonClick={onBannerButtonClick}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default ShowBannersSection;
