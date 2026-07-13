// =============================================================================
// CATEGORIES SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	Carousel,
	placeholderImage,
	getS3ImageUrl,
	CarouselOptions,
	AllCategoriesSectionProps,
	CategoryCardProps,
	Image,
} from "../imports";

// Category Card Component (same as before)
// SQUARE card — honors the builder's "Style" control (settings.uiType).
// The container forwards uiType; a theme that ignores it leaves the merchant's
// Circle/Square/Slider choice with no effect on the storefront or the preview.
const SquareCategoryCard = ({ category, onCategoryClick }: CategoryCardProps) => {
	const handleClick = () => {
		onCategoryClick(category.slug);
	};

	return (
		<button
			onClick={handleClick}
			className="group flex flex-col gap-3 text-left cursor-pointer w-full">
			<div className="relative w-full h-[220px] md:h-[300px] overflow-hidden bg-[#eee2d6] border border-[#191016]">
				<Image
					src={
						category.logo
							? getS3ImageUrl(category.logo, "MEDIA")
							: placeholderImage
					}
					alt={category.name}
					fill
					unoptimized={true}
					className="object-cover transition-opacity duration-500 group-hover:opacity-90"
				/>
			</div>
			<div className="flex justify-between items-baseline gap-3 text-[12px] tracking-[0.08em] uppercase">
				<span className="text-[#191016] truncate">{category.name}</span>
				{typeof category.productCount === "number" ? (
					<span className="text-[#6f6259] whitespace-nowrap">
						{category.productCount} items
					</span>
				) : null}
			</div>
		</button>
	);
};

const CategoryCard = ({ category, onCategoryClick }: CategoryCardProps) => {
	const handleClick = () => {
		onCategoryClick(category.slug);
	};

	return (
		<button
			onClick={handleClick}
			className="p-2 pt-0 text-center flex flex-col items-center cursor-pointer group">
			{/* Image Container */}
			<div className="mb-2 md:mb-4 overflow-hidden w-[4rem] h-[4rem] sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[6.5rem] lg:h-[6.5rem] relative rounded-full border-2 border-ink rangeen-weave transition-transform group-hover:-translate-y-0.5">
				<Image
					src={
						category.logo
							? getS3ImageUrl(category.logo, "MEDIA")
							: placeholderImage
					}
					alt={category.name}
					blurDataURL="https://www.unfe.org/wp-content/uploads/2019/04/SM-placeholder.png"
					placeholder="blur"
					width={100}
					height={100}
					layout="responsive"
					objectFit="contain"
					className="w-full h-full"
					unoptimized={true}
					style={{
						aspectRatio: 1,
						objectFit: "contain",
					}}
				/>
			</div>

			{/* Title */}
			<div>
				<h4 className="px-[1px] overflow-hidden text-ink text-[0.58rem] sm:text-[0.73rem] md:text-[0.85rem] font-bold line-clamp-2 group-hover:text-magenta transition-colors">
					{category.name}
				</h4>
			</div>
		</button>
	);
};

// Section Header Component
const SectionHeader = ({
	title,
	subtitle,
	showViewAll,
	onViewAllClick,
}: {
	title?: string;
	subtitle?: string;
	showViewAll?: boolean;
	onViewAllClick?: () => void;
}) => {
	if (!title && !subtitle) return null;

	return (
		<div className="flex justify-between items-end gap-4 mb-6">
			<div>
				{title && (
					<h2 className="font-display text-3xl md:text-4xl tracking-tight text-ink mb-2">
						{title}
					</h2>
				)}
				{subtitle && <p className="text-[#6f6259]">{subtitle}</p>}
			</div>
			{showViewAll && onViewAllClick && (
				<button
					onClick={onViewAllClick}
					className="shrink-0 text-sm font-bold text-magenta border-b-2 border-magenta transition-colors">
					View all →
				</button>
			)}
		</div>
	);
};

// Loading Component
const CategoriesLoading = () => (
	<div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 gap-4">
		{[...Array(16)].map((_, index) => (
			<div
				key={index}
				className="flex flex-col items-center animate-pulse">
				<div className="w-[4rem] h-[4rem] sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[6.5rem] lg:h-[6.5rem] bg-gray-200 rounded-full mb-2"></div>
				<div className="h-4 bg-gray-200 rounded w-16"></div>
			</div>
		))}
	</div>
);

// Error Component
const CategoriesError = ({ error }: { error: string }) => (
	<div className="text-center py-8">
		<p className="text-red-600 mb-4">Failed to load categories: {error}</p>
		<button
			onClick={() => window.location.reload()}
			className="bg-magenta text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-600 transition-colors">
			Try Again
		</button>
	</div>
);

// Main AllCategoriesSection Component with Embla Carousel
const AllCategoriesSection = ({
	categories,
	loading,
	error,
	sectionHeader,
	windowWidth,
	settings,
	className = "",
	uiType = "circle",
	onCategoryClick,
	onViewAllClick,
}: AllCategoriesSectionProps) => {
	// Builder "Style" control (settings.uiType), forwarded by the container.
	const isSquare = uiType === "square";
	// "Slider" style = carousel at every breakpoint. The separate "Slider mode"
	// switch (settings.isSlider, default true) keeps the mobile/tablet carousel;
	// turning it OFF renders a static grid at every breakpoint. Both controls are
	// offered by the builder, so both must do something.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const sliderMode = (settings as any)?.isSlider !== false;
	const isSliderOnly = uiType === "slider";
	const Card = isSquare ? SquareCategoryCard : CategoryCard;
	const gridClasses = isSquare
		? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3"
		: "grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8";
	// Show loading state
	if (loading) {
		return (
			<div className={`py-8 ${className}`}>
				<div className="container mx-auto px-4">
					<SectionHeader
						{...sectionHeader}
						onViewAllClick={onViewAllClick}
					/>
					<CategoriesLoading />
				</div>
			</div>
		);
	}

	// Show error state
	if (error) {
		return (
			<div className={`py-8 ${className}`}>
				<div className="container mx-auto">
					<SectionHeader
						{...sectionHeader}
						onViewAllClick={onViewAllClick}
					/>
					<CategoriesError error={error} />
				</div>
			</div>
		);
	}

	// No categories found
	if (!categories || categories.length === 0) {
		return null;
	}

	// Carousel options — wider slides for square tiles, dense rows for circles.
	const carouselOptions: CarouselOptions = isSquare
		? {
				slidesPerView: 1,
				spaceBetween: 20,
				breakpoints: {
					320: { slidesPerView: 1 },
					640: { slidesPerView: 2 },
					1024: { slidesPerView: 3 },
				},
				pagination: { clickable: true },
				loop: false,
				dragFree: false,
				containScroll: "trimSnaps",
		  }
		: {
		slidesPerView: 3,
		spaceBetween: 16,
		breakpoints: {
			320: { slidesPerView: 4 },
			640: { slidesPerView: 5 },
			768: { slidesPerView: 6 },
			1024: { slidesPerView: 7 },
			1280: { slidesPerView: 8 },
		},
		grid: {
			rows: 2,
			fill: "row",
		},
		pagination: {
			clickable: true,
		},
		loop: false,
		dragFree: false,
		containScroll: "trimSnaps",
	  };

	return (
		<div className={`py-8 ${className}`}>
			<div className="container mx-auto px-4">
				{/* Section Header */}
				<SectionHeader
					{...sectionHeader}
					onViewAllClick={onViewAllClick}
				/>

				{/* Static grid on desktop — skipped when the merchant picked "Slider" */}
				{!isSliderOnly ? (
				<div className={sliderMode ? "hidden lg:block" : "block"}>
					<div className={`grid ${gridClasses} gap-4`}>
						{categories.map((category) => (
							<Card
								key={category.id}
								category={category}
								onCategoryClick={onCategoryClick}
							/>
						))}
					</div>
				</div>
				) : null}

				{/* Carousel — mobile/tablet always, every breakpoint for "Slider" */}
				<div className={isSliderOnly ? "block" : sliderMode ? "lg:hidden" : "hidden"}>
					<Carousel
						options={carouselOptions}
						windowWidth={windowWidth}
						className="pb-8">
						{categories.map((category) => (
							<Card
								key={category.id}
								category={category}
								onCategoryClick={onCategoryClick}
							/>
						))}
					</Carousel>
				</div>

				{/* Alternative: Pure CSS Grid (if you prefer over carousel) */}
				{/* 
        <div className="flex flex-wrap justify-center">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex-[0_0_25%] sm:flex-[0_0_20%] lg:flex-[0_0_16.6%] xl:flex-[0_0_14.2%] 2xl:flex-[0_0_12.5%]"
            >
              <CategoryCard
                category={category}
                onCategoryClick={onCategoryClick}
              />
            </div>
          ))}
        </div>
        */}
			</div>
		</div>
	);
};

export { AllCategoriesSection, CategoryCard };
