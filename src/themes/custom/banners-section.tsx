// =============================================================================
// BANNERS SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	getS3ImageUrl,
	BannerCardProps,
	ShowBannersSectionProps,
	Image,
} from "../imports";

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

	const bannerClasses = `relative rounded-xl overflow-hidden border-2 border-ink ${
		!showButton && banner.title ? "" : ""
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
				src={getS3ImageUrl(banner.image)}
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
					<p className="text-xs md:text-sm xl:text-base font-bold text-white uppercase tracking-[0.18em] mb-1 md:mb-2">
						{banner.title}
					</p>
					<h3
						className="text-2xl sm:text-3xl xl:text-5xl font-display leading-[1.05] tracking-tight text-white capitalize mb-4 md:mb-6"
						style={{
							fontFamily:
								'"Archivo Black",Archivo,sans-serif',
						}}>
						{banner.description}
					</h3>
					<button
						className="py-2 md:py-[13px] px-5 md:px-8 inline-block rounded-full bg-magenta text-white text-xs md:text-base font-bold hover:bg-primary-600 transition-colors"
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
					<p className="text-center text-lg md:text-xl font-bold py-2 bg-white text-ink">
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
