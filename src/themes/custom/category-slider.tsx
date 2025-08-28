// =============================================================================
// CATEGORIES SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Carousel from "@/components/embla-carousel";
import { placeholderImage } from "@/lib/constant";
import { getS3ImageUrl } from "@/lib/utils";
import { CarouselOptions } from "@/types/carousel";
import { AllCategoriesSectionProps, CategoryCardProps } from "@/types/category";
import Image from "next/image";

// Category Card Component (same as before)
const CategoryCard = ({ category, onCategoryClick }: CategoryCardProps) => {
	const handleClick = () => {
		onCategoryClick(category.slug);
	};

	return (
		<button
			onClick={handleClick}
			className="p-2 pt-0 text-center flex flex-col items-center cursor-pointer group">
			{/* Image Container */}
			<div className="mb-2 md:mb-4 overflow-hidden w-[4rem] h-[4rem] sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[6.5rem] lg:h-[6.5rem] relative rounded-full group-hover:shadow-lg transition-shadow">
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
				<h4 className="px-[1px] overflow-hidden text-gray-800 text-[0.58rem] sm:text-[0.73rem] md:text-[0.85rem] font-bold line-clamp-2 group-hover:text-blue-600 transition-colors">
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
		<div className="flex justify-between items-center mb-6">
			<div>
				{title && (
					<h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
						{title}
					</h2>
				)}
				{subtitle && <p className="text-gray-600">{subtitle}</p>}
			</div>
			{showViewAll && onViewAllClick && (
				<button
					onClick={onViewAllClick}
					className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
					View All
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
			className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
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
	onCategoryClick,
	onViewAllClick,
}: AllCategoriesSectionProps) => {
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

	// Carousel options matching original Swiper configuration
	const carouselOptions: CarouselOptions = {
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

				{/* Categories Grid - Static Layout for Large Screens */}
				<div className="hidden lg:block">
					<div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 gap-4">
						{categories.map((category) => (
							<CategoryCard
								key={category.id}
								category={category}
								onCategoryClick={onCategoryClick}
							/>
						))}
					</div>
				</div>

				{/* Categories Embla Carousel - Mobile/Tablet */}
				<div className="lg:hidden">
					<Carousel
						options={carouselOptions}
						windowWidth={windowWidth}
						className="pb-8">
						{categories.map((category) => (
							<CategoryCard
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
