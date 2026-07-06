// =============================================================================
// SECTION HEADER FILTER PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	Carousel,
	useWindowSize,
	getS3ImageUrl,
	SectionHeaderFilterProps,
	TabItem,
	Image,
} from "../imports";

// Arrow Icons
const LeftIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="16"
		height="16"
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
);

const RightIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="16"
		height="16"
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
);

// Show More Button Component
const ShowMoreButton = ({ type, text }: { type: string; text?: string }) => (
	<button className="bg-magenta hover:bg-primary-600 text-white px-6 py-2.5 rounded-full font-bold transition-colors">
		{text || "View all →"}
	</button>
);

// Arrow Button Component
const ArrowButton = ({
	type,
	onClick,
	className = "",
}: {
	type: "left" | "right";
	onClick?: () => void;
	className?: string;
}) => (
	<button
		onClick={onClick}
		className={`p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ${className}`}>
		{type === "left" ? <LeftIcon /> : <RightIcon />}
	</button>
);

// Filter Item Component
const FilterItem = ({
	item,
	isActive,
	onClick,
}: {
	item: TabItem;
	isActive: boolean;
	onClick: () => void;
}) => (
	<button
		className={`flex items-center gap-2 px-5 py-2 rounded-full border-2 font-bold transition-colors whitespace-nowrap ${
			isActive
				? "bg-ink text-white border-ink"
				: "bg-white text-ink border-ink hover:bg-magenta hover:text-white hover:border-magenta"
		}`}
		onClick={onClick}>
		{item.logo && (
			<Image
				src={getS3ImageUrl(item.logo, "MEDIA")}
				alt={item.name}
				unoptimized={true}
				layout="responsive"
				width={50}
				height={20}
				className="max-w-[50px] max-h-[30px] md:max-w-[90px] md:max-h-[45px]"
				style={{
					objectFit: "contain",
					objectPosition: "center",
					minWidth: 16,
					minHeight: 16,
				}}
			/>
		)}

		{item.name && <p className="text-sm font-medium">{item.name}</p>}
	</button>
);

// Main SectionHeaderFilter Component
const SectionHeaderFilter = ({
	title,
	filterItems,
	filterIndex,
	btnText,
	link,
	align,
	randomKey,
	settings,
	onFilterChange,
	onLinkClick,
}: SectionHeaderFilterProps) => {
	const { width: windowWidth } = useWindowSize();

	// Carousel options for filter items
	const carouselOptions = {
		slidesPerView: "auto" as const,
		spaceBetween: 24,
		loop: false,
		dragFree: true,
		containScroll: "trimSnaps" as const,
		navigation: {
			enabled: true,
			hideOnSingleSlide: true,
		},
	};

	return (
		<div className="section-header filter-header bg-cream border-b-2 border-ink py-4">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between gap-4">
					<div className="flex-1 min-w-0">
						<h2 className="font-display text-2xl md:text-3xl tracking-tight text-ink mb-4">
							{title}
						</h2>

						{filterItems.length > 0 && (
							<div className="filter-container">
								<div className="relative">
									<Carousel
										key={randomKey}
										options={carouselOptions as any}
										windowWidth={windowWidth}
										className="filter-items-carousel"
										slideClassName="!w-auto">
										{filterItems.map((item, index) => (
											<FilterItem
												key={index}
												item={item}
												isActive={index === filterIndex}
												onClick={() =>
													onFilterChange(index)
												}
											/>
										))}
									</Carousel>
								</div>
							</div>
						)}
					</div>

					{link && link !== "" && link !== "#" && (
						<div className="flex-shrink-0">
							<button onClick={onLinkClick}>
								<ShowMoreButton type="all" text={btnText} />
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default SectionHeaderFilter;
