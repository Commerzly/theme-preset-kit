// =============================================================================
// BLOG WIDGET PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	getS3ImageUrl,
	BlogCardProps,
	BlogWidgetProps,
	NumberedPaginationProps,
} from "../imports";

import {
	ArrowRight,
	Calendar,
	ChevronLeft,
	ChevronRight,
	Loader,
} from "lucide-react";

// Blog Card Component
const BlogCard = ({
	blog,
	onBlogClick,
	onCategoryClick,
	onTagClick,
	formatDate,
}: BlogCardProps) => {
	const handleCardClick = () => {
		onBlogClick(blog);
	};

	return (
		<article className="bg-white rounded-xl border-2 border-ink transition-colors duration-300 overflow-hidden group">
			<div className="relative overflow-hidden rangeen-weave">
				<img
					src={getS3ImageUrl(blog.featuredImage, "MEDIA")}
					alt={blog.title}
					className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
				/>
				<div className="absolute top-3 left-3">
					<button
						onClick={() => onCategoryClick(blog.categories[0])}
						className="bg-magenta text-white px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full hover:bg-primary-600 transition-colors">
						{blog.categories[0]?.name}
					</button>
				</div>
			</div>

			<div className="p-6">
				<h3 className="text-xl font-display text-ink mb-2 line-clamp-2 group-hover:text-magenta transition-colors">
					{blog.title}
				</h3>

				<p className="text-secondary-400 mb-4 line-clamp-3 leading-relaxed">
					{blog.excerpt}
				</p>

				<div className="flex items-center justify-between text-sm text-secondary-400 mb-4">
					<div className="flex items-center space-x-4">
						<div className="flex items-center space-x-1">
							<Calendar className="h-4 w-4" />
							<span>
								{formatDate(blog.publishedAt || blog.createdAt)}
							</span>
						</div>
					</div>
				</div>

				<div className="flex items-center justify-between">
					<div className="flex flex-wrap gap-1">
						{blog.tags.slice(0, 2).map((tag, index) => (
							<button
								key={index}
								onClick={() => onTagClick(tag)}
								className="border border-ink text-ink px-2 py-1 text-xs rounded-full hover:bg-ink hover:text-white transition-colors">
								{tag?.name}
							</button>
						))}
						{blog.tags.length > 2 && (
							<span className="border border-ink text-ink px-2 py-1 text-xs rounded-full">
								+{blog.tags.length - 2}
							</span>
						)}
					</div>

					<button
						onClick={handleCardClick}
						className="flex items-center space-x-1 text-magenta hover:text-primary-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
						<span>Read more</span>
						<ArrowRight className="h-4 w-4" />
					</button>
				</div>
			</div>
		</article>
	);
};

// Numbered Pagination Component
const NumberedPagination = ({
	pagination,
	pageNumbers,
	onPageChange,
}: NumberedPaginationProps) => {
	const { currentPage, totalPages } = pagination;

	return (
		<div className="flex items-center justify-center space-x-2 mt-8">
			<button
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
				className="flex items-center space-x-1 px-4 py-2 border-2 border-ink rounded-full font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cream transition-colors">
				<ChevronLeft className="h-4 w-4" />
				<span>Previous</span>
			</button>

			<div className="flex items-center space-x-1">
				{pageNumbers.map((page, index) => (
					<div key={index}>
						{page === "..." ? (
							<span className="px-3 py-2 text-secondary-400">...</span>
						) : (
							<button
								onClick={() => onPageChange(page as number)}
								className={`px-4 py-2 rounded-full font-bold transition-colors ${
									currentPage === page
										? "bg-magenta text-white"
										: "border-2 border-ink hover:bg-cream"
								}`}>
								{page}
							</button>
						)}
					</div>
				))}
			</div>

			<button
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
				className="flex items-center space-x-1 px-4 py-2 border-2 border-ink rounded-full font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cream transition-colors">
				<span>Next</span>
				<ChevronRight className="h-4 w-4" />
			</button>
		</div>
	);
};

// Loading Component
const BlogLoading = ({ layoutClasses }: { layoutClasses: string }) => (
	<div className={layoutClasses}>
		<div className="flex items-center justify-center py-12">
			<div className="flex items-center space-x-3">
				<Loader className="h-6 w-6 animate-spin text-magenta" />
				<span className="text-secondary-400">Loading blogs...</span>
			</div>
		</div>
	</div>
);

// Error Component
const BlogError = ({
	error,
	onRetry,
	layoutClasses,
}: {
	error: string;
	onRetry: () => void;
	layoutClasses: string;
}) => (
	<div className={layoutClasses}>
		<div className="text-center py-12">
			<p className="text-red-600 mb-4">{error}</p>
			<button
				onClick={onRetry}
				className="bg-magenta text-white font-bold px-6 py-2.5 rounded-full hover:bg-primary-600 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Empty State Component
const BlogEmpty = ({ layoutClasses }: { layoutClasses: string }) => (
	<div className={layoutClasses}>
		<div className="text-center py-12">
			<p className="text-gray-500 text-lg">
				No blogs found matching your criteria.
			</p>
		</div>
	</div>
);

// Main BlogWidget Component
const BlogWidget = ({
	blogs,
	pagination,
	config,
	loading,
	loadingMore,
	error,
	layoutClasses,
	pageNumbers,
	onPageChange,
	onLoadMore,
	onBlogClick,
	onCategoryClick,
	onTagClick,
	formatDate,
}: BlogWidgetProps) => {
	// Show loading state
	if (loading) {
		return <BlogLoading layoutClasses={layoutClasses} />;
	}

	// Show error state
	if (error) {
		return (
			<BlogError
				error={error}
				onRetry={() => window.location.reload()}
				layoutClasses={layoutClasses}
			/>
		);
	}

	return (
		<div id="blog-widget" className={`pt-4 pb-8 ${layoutClasses}`}>
			{/* Header */}
			<div className="mb-8">
				<h2 className="text-3xl font-display text-ink mb-2">
					{config.sectionTitle}
				</h2>
				<div className="flex items-center justify-between">
					<p className="text-secondary-400">
						{config.blogSelection === "all"
							? `Showing all ${pagination.totalPosts} posts`
							: `Showing ${pagination.totalPosts} selected posts`}
					</p>
				</div>
			</div>

			{/* Blog Grid */}
			{blogs.length === 0 ? (
				<BlogEmpty layoutClasses="" />
			) : (
				<>
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{blogs.map((blog) => (
							<BlogCard
								key={blog.id}
								blog={blog}
								onBlogClick={onBlogClick}
								onCategoryClick={onCategoryClick}
								onTagClick={onTagClick}
								formatDate={formatDate}
							/>
						))}
					</div>

					{/* Pagination */}
					{config.pagination === "pages" &&
						pagination.totalPages > 1 && (
							<NumberedPagination
								pagination={pagination}
								pageNumbers={pageNumbers}
								onPageChange={onPageChange}
							/>
						)}

					{config.pagination === "infinite" && pagination.hasMore && (
						<div className="flex justify-center mt-8">
							<button
								onClick={onLoadMore}
								disabled={loadingMore}
								className="flex items-center space-x-2 bg-magenta text-white font-bold px-6 py-3 rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
								{loadingMore ? (
									<>
										<Loader className="h-4 w-4 animate-spin" />
										<span>Loading more...</span>
									</>
								) : (
									<>
										<span>Load More Posts</span>
										<ArrowRight className="h-4 w-4" />
									</>
								)}
							</button>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default BlogWidget;
