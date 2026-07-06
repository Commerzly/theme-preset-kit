"use client";

// themes/default/blog-list.tsx
import {
	BlogItem,
	BlogSectionProps,
	Image,
} from "../imports";

// Blog Card Component
const BlogCard = ({
	blog,
	onBlogClick,
	onCategoryClick,
	onTagClick,
}: {
	blog: BlogItem;
	onBlogClick: (slug: string) => void;
	onCategoryClick?: (slug: string) => void;
	onTagClick?: (slug: string) => void;
}) => {
	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	};

	const handleCardClick = () => {
		onBlogClick(blog.slug);
	};

	const handleCategoryClick = (e: React.MouseEvent, categorySlug: string) => {
		e.stopPropagation();
		if (onCategoryClick) {
			onCategoryClick(categorySlug);
		}
	};

	return (
		<article
			className="blog-card group bg-white rounded-xl border-2 border-ink transition-colors duration-200 overflow-hidden cursor-pointer"
			onClick={handleCardClick}>
			{/* Featured Image */}
			<div className="blog-card__image-wrapper relative aspect-[16/10] overflow-hidden rangeen-weave">
				{blog.featuredImage ? (
					<Image
						src={blog.featuredImage}
						alt={blog.title}
						fill
						className="object-cover group-hover:scale-105 transition-transform duration-300"
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					/>
				) : (
					<div className="w-full h-full flex items-center justify-center rangeen-weave">
						<span className="text-secondary-400 text-lg">No Image</span>
					</div>
				)}

				{/* Category Badge */}
				{blog.categories && blog.categories.length > 0 && (
					<button
						onClick={(e) =>
							handleCategoryClick(e, blog.categories[0].slug)
						}
						className="absolute top-4 left-4 bg-magenta text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full hover:bg-primary-600 transition-colors">
						{blog.categories[0].name}
					</button>
				)}
			</div>

			{/* Content */}
			<div className="blog-card__content p-6">
				<h3 className="blog-card__title text-xl font-display text-ink mb-3 line-clamp-2 group-hover:text-magenta transition-colors">
					{blog.title}
				</h3>

				<p className="blog-card__excerpt text-secondary-400 text-sm leading-relaxed mb-4 line-clamp-3">
					{blog.excerpt}
				</p>

				{/* Meta Information */}
				<div className="blog-card__meta flex items-center justify-between text-xs text-secondary-400">
					<time dateTime={blog.publishedAt || blog.createdAt}>
						{formatDate(blog.publishedAt || blog.createdAt)}
					</time>

					<div className="flex items-center space-x-2">
						{blog.readTime && <span>{blog.readTime} min read</span>}
						{blog.viewCount && (
							<span>• {blog.viewCount} views</span>
						)}
					</div>
				</div>

				{/* Tags */}
				{blog.tags && blog.tags.length > 0 && (
					<div className="blog-card__tags mt-4 flex flex-wrap gap-2">
						{blog.tags.slice(0, 3).map((tag) => (
							<button
								key={tag.id}
								onClick={(e) => {
									e.stopPropagation();
									if (onTagClick) onTagClick(tag.slug);
								}}
								className="text-xs border border-ink text-ink px-2 py-1 rounded-full hover:bg-ink hover:text-white transition-colors">
								#{tag.name}
							</button>
						))}
					</div>
				)}
			</div>
		</article>
	);
};

// Blog Card Skeleton Component
const BlogCardSkeleton = () => {
	return (
		<div className="blog-skeleton bg-white rounded-xl overflow-hidden border-2 border-ink">
			<div className="aspect-[16/10] bg-gray-200 animate-pulse" />
			<div className="p-6">
				<div className="h-6 bg-gray-200 rounded mb-3 animate-pulse" />
				<div className="space-y-2 mb-4">
					<div className="h-4 bg-gray-200 rounded animate-pulse" />
					<div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
				</div>
				<div className="flex justify-between items-center">
					<div className="h-3 bg-gray-200 rounded w-20 animate-pulse" />
					<div className="h-3 bg-gray-200 rounded w-16 animate-pulse" />
				</div>
			</div>
		</div>
	);
};

// Search Component
const BlogSearch = ({
	searchQuery,
	onSearchChange,
	placeholder = "Search blogs...",
}: {
	searchQuery: string;
	onSearchChange: (query: string) => void;
	placeholder?: string;
}) => {
	return (
		<div className="blog-search relative max-w-md mx-auto mb-8">
			<div className="relative">
				<input
					type="text"
					placeholder={placeholder}
					value={searchQuery}
					onChange={(e) => onSearchChange(e.target.value)}
					className="w-full pl-10 pr-4 py-3 border-2 border-ink rounded-full bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
				/>
				<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
					<svg
						className="h-5 w-5 text-gray-400"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						/>
					</svg>
				</div>
			</div>
		</div>
	);
};

// Filter Summary Component
const FilterSummary = ({
	filterSummary,
	hasActiveFilters,
	onClearFilters,
}: {
	filterSummary: string[];
	hasActiveFilters: boolean;
	onClearFilters: () => void;
}) => {
	if (!hasActiveFilters) return null;

	return (
		<div className="filter-summary mb-6 p-4 bg-cream rounded-xl border-2 border-ink">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<span className="text-sm font-bold text-ink">
						Active filters:
					</span>
					<span className="text-sm text-secondary-400">
						{filterSummary.join(", ")}
					</span>
				</div>
				<button
					onClick={onClearFilters}
					className="text-sm font-bold text-magenta hover:text-primary-600 transition-colors">
					Clear all
				</button>
			</div>
		</div>
	);
};

// Section Header Component
const SectionHeader = ({
	title,
	subtitle,
	showViewAll = false,
	onViewAllClick,
}: {
	title?: string;
	subtitle?: string;
	showViewAll?: boolean;
	onViewAllClick?: () => void;
}) => {
	if (!title && !subtitle) return null;

	return (
		<div className="section-header text-center mb-8">
			{title && (
				<h2 className="text-3xl font-display text-ink mb-2">
					{title}
				</h2>
			)}
			{subtitle && (
				<p className="text-lg text-secondary-400 mb-4">{subtitle}</p>
			)}
			<div className="w-16 h-1 bg-magenta mx-auto mb-6"></div>

			{showViewAll && onViewAllClick && (
				<button
					onClick={onViewAllClick}
					className="inline-flex items-center text-magenta hover:text-primary-600 font-bold transition-colors">
					View All Posts
					<svg
						className="ml-1 w-4 h-4"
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
				</button>
			)}
		</div>
	);
};

// Error State Component
const ErrorState = ({
	error,
	onRetry,
}: {
	error: string;
	onRetry?: () => void;
}) => {
	return (
		<div className="error-state text-center py-12">
			<div className="error-icon text-red-400 mb-4">
				<svg
					className="mx-auto h-12 w-12"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
					/>
				</svg>
			</div>
			<h3 className="text-lg font-display text-ink mb-2">
				Something went wrong
			</h3>
			<p className="text-gray-600 mb-4">{error}</p>
			{onRetry && (
				<button
					onClick={onRetry}
					className="bg-magenta text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-600 transition-colors">
					Try Again
				</button>
			)}
		</div>
	);
};

// Empty State Component
const EmptyState = ({
	message = "No blog posts found",
}: {
	message?: string;
}) => {
	return (
		<div className="empty-state text-center py-12">
			<div className="empty-icon text-gray-400 mb-4">
				<svg
					className="mx-auto h-12 w-12"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
					/>
				</svg>
			</div>
			<h3 className="text-lg font-display text-ink mb-2">
				No blogs available
			</h3>
			<p className="text-gray-600">{message}</p>
		</div>
	);
};

// Main Blog List Component
const BlogList = (
	props: BlogSectionProps & {
		onSearchChange?: (query: string) => void;
		onCategoryClick?: (slug: string) => void;
		onTagClick?: (slug: string) => void;
		onClearFilters?: () => void;
	}
) => {
	const {
		blogs,
		loading,
		error,
		sectionHeader,
		hasMore,
		settings = {},
		className = "",
		onBlogClick,
		onViewAllClick,
		onLoadMore,
		onSearchChange,
		onCategoryClick,
		onTagClick,
		onClearFilters,
	} = props;

	const {
		enableSearch = true,
		enableInfiniteScroll = true,
		searchQuery = "",
		filterSummary = [],
		hasActiveFilters = false,
		gridCols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
	} = settings;

	// Determine grid classes
	const getGridClasses = () => {
		return `blog-grid grid gap-8 ${gridCols}`;
	};

	const containerClasses = [
		"blog-list-section",
		settings.backgroundColor && `bg-${settings.backgroundColor}`,
		settings.padding || "py-12",
		className,
	]
		.filter(Boolean)
		.join(" ");

	// Handle error state
	if (error && !loading) {
		return (
			<section className={containerClasses}>
				<div className="container mx-auto px-4">
					<SectionHeader
						{...sectionHeader}
						onViewAllClick={onViewAllClick}
					/>
					<ErrorState error={error} />
				</div>
			</section>
		);
	}

	return (
		<section className={containerClasses}>
			<div className="container mx-auto px-4">
				<SectionHeader
					{...sectionHeader}
					onViewAllClick={onViewAllClick}
				/>

				{/* Search */}
				{enableSearch && onSearchChange && (
					<BlogSearch
						searchQuery={searchQuery}
						onSearchChange={onSearchChange}
						placeholder="Search blog posts..."
					/>
				)}

				{/* Filter Summary */}
				{onClearFilters && (
					<FilterSummary
						filterSummary={filterSummary}
						hasActiveFilters={hasActiveFilters}
						onClearFilters={onClearFilters}
					/>
				)}

				{/* Blog Grid */}
				{enableInfiniteScroll && hasMore ? (
					<div id="blog-infinite-scroll">
						<div className={getGridClasses()}>
							{blogs.map((blog) => (
								<BlogCard
									key={blog.id}
									blog={blog}
									onBlogClick={onBlogClick}
									onCategoryClick={onCategoryClick}
									onTagClick={onTagClick}
								/>
							))}
						</div>

						{/* Load More Button for Infinite Scroll */}
						{hasMore && !loading && (
							<div className="text-center mt-8">
								<button
									onClick={onLoadMore}
									className="bg-magenta text-white font-bold px-6 py-3 rounded-full hover:bg-primary-600 transition-colors">
									Load More Posts
								</button>
							</div>
						)}
					</div>
				) : (
					<div className={getGridClasses()}>
						{blogs.map((blog) => (
							<BlogCard
								key={blog.id}
								blog={blog}
								onBlogClick={onBlogClick}
								onCategoryClick={onCategoryClick}
								onTagClick={onTagClick}
							/>
						))}
					</div>
				)}

				{/* Loading State */}
				{loading && (
					<div className={getGridClasses()}>
						{Array.from({ length: 6 }).map((_, index) => (
							<BlogCardSkeleton key={`skeleton-${index}`} />
						))}
					</div>
				)}

				{/* Empty State */}
				{!loading && blogs.length === 0 && <EmptyState />}

				{/* End Message for Infinite Scroll */}
				{enableInfiniteScroll && !hasMore && blogs.length > 0 && (
					<div className="text-center mt-8 text-gray-600">
						You've reached the end of the posts
					</div>
				)}
			</div>
		</section>
	);
};

export default BlogList;
