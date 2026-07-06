// themes/default/search-page.tsx
"use client";

import {
	Link,
	SearchPageProps,
	useState,
	ProductCardContainer,
} from "../imports";
import { useCardSettings } from "@/stores/shop-store";
import FilterSidebar from "@/components/filters/FilterSidebar";

// Breadcrumb Component
const Breadcrumb = ({
	searchQuery,
	totalResults,
}: {
	searchQuery: string;
	totalResults: number;
}) => {
	const breadcrumbs = [
		{ name: "Home", path: "/" },
		{ name: "Search", path: "/search" },
		...(searchQuery
			? [
					{
						name: `"${searchQuery}"`,
						path: `/search/${encodeURIComponent(searchQuery)}`,
					},
			  ]
			: []),
	];

	return (
		<nav className="breadcrumb flex items-center space-x-2 text-sm text-secondary-400 mb-6">
			{breadcrumbs.map((crumb, index) => (
				<div key={crumb.path} className="flex items-center">
					{index > 0 && (
						<svg
							className="w-4 h-4 mx-2 text-secondary-300"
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
					)}
					<Link
						href={crumb.path}
						className={`hover:text-magenta transition-colors ${
							index === breadcrumbs.length - 1
								? "text-ink font-semibold"
								: ""
						}`}>
						{crumb.name}
					</Link>
				</div>
			))}
		</nav>
	);
};

// Search Header Component
const SearchHeader = ({
	searchQuery,
	totalResults,
}: {
	searchQuery: string;
	totalResults: number;
}) => {
	return (
		<div className="search-header mb-8">
			<div className="kicker mb-2">Search the store</div>
			<h1 className="search-title font-display text-4xl md:text-5xl text-ink tracking-tight mb-2">
				{searchQuery ? `Results for "${searchQuery}"` : "Search"}
			</h1>

			<p className="search-count text-secondary-400 font-semibold">
				{totalResults} {totalResults === 1 ? "result" : "results"} found
			</p>
		</div>
	);
};

// Sort Dropdown Component
const SortDropdown = ({
	activeSort,
	onSortChange,
}: {
	activeSort?: string;
	onSortChange: (sort: string) => void;
}) => {
	const sortOptions = [
		{ value: "relevance", label: "Relevance" },
		{ value: "price_asc", label: "Price: Low to High" },
		{ value: "price_desc", label: "Price: High to Low" },
		{ value: "newest", label: "Newest First" },
		{ value: "rating", label: "Best Rated" },
	];

	return (
		<div className="sort-dropdown">
			<label className="text-sm font-semibold text-ink mr-3">
				Sort by:
			</label>
			<select
				value={activeSort || "relevance"}
				onChange={(e) => onSortChange(e.target.value)}
				className="border-2 border-ink rounded-full px-4 py-2 text-sm font-semibold text-ink bg-white focus:outline-none focus:ring-2 focus:ring-magenta">
				{sortOptions.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
};

// Main Search Page Component
const SearchPage = (props: SearchPageProps & {
	onSearch?: (query: string) => void;
	onFilter?: (filters: any) => void;
	onFilterChange?: (filters: any) => void;
	onClearFilters?: () => void;
	onLoadMore?: () => void;
	onProductClick?: (slug: string) => void;
	onCategoryClick?: (slug: string) => void;
	onBrandClick?: (slug: string) => void;
}) => {
	const {
		searchQuery,
		searchResults,
		totalResults,
		loading,
		error,
		hasMore,
		brands = [],
		categories = [],
		filterAttributes,
		activeFilters = { brands: [], attributes: {} },
		onFilterChange,
		loadMore,
	} = props;

	const cardSettings = useCardSettings();
	const [showMobileFilter, setShowMobileFilter] = useState(false);
	const [activeSort, setActiveSort] = useState('relevance');

	const handleFilterChange = (newFilters: any) => {
		if (onFilterChange) {
			onFilterChange(newFilters);
		}
	};

	const handleSortChange = (sort: string) => {
		setActiveSort(sort);
		props.sortBy?.(
			sort as "relevance" | "price_asc" | "price_desc" | "newest" | "rating"
		);
	};

	if (error) {
		return (
			<div className="search-page-error min-h-screen bg-cream flex items-center justify-center">
				<div className="text-center">
					<div className="text-magenta mb-4">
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
					<h2 className="font-display text-2xl text-ink mb-2">
						Something went wrong
					</h2>
					<p className="text-secondary-400 mb-4">{error}</p>
					<button
						onClick={() => window.location.reload()}
						className="bg-magenta text-white px-6 py-3 rounded-full font-bold hover:bg-primary-600 transition-colors">
						Try Again
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="search-page bg-cream min-h-screen">
			<div className="container mx-auto px-4 py-8">
				<Breadcrumb
					searchQuery={searchQuery}
					totalResults={totalResults}
				/>

				<SearchHeader
					searchQuery={searchQuery}
					totalResults={totalResults}
				/>

				<div className="search-content grid grid-cols-1 lg:grid-cols-4 gap-8">
					{/* Desktop Filter Sidebar */}
					<div className="hidden lg:block">
						<FilterSidebar
							brands={brands}
							categories={categories}
							attributes={filterAttributes}
							activeFilters={activeFilters}
							onFilterChange={handleFilterChange}
						/>
					</div>

					{/* Results Section */}
					<div className="lg:col-span-3">
						<div className="results-header flex items-center justify-between mb-6">
							<div className="flex items-center space-x-4">
								<SortDropdown
									activeSort={activeSort}
									onSortChange={handleSortChange}
								/>

								{/* Mobile Filter Toggle */}
								<button
									onClick={() => setShowMobileFilter(true)}
									className="lg:hidden flex items-center space-x-2 px-4 py-2 border-2 border-ink rounded-full text-sm font-semibold text-ink hover:bg-ink hover:text-white transition-colors">
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z"
										/>
									</svg>
									<span>Filters</span>
								</button>
							</div>

							<span className="text-sm font-semibold text-secondary-400">
								{totalResults}{" "}
								{totalResults === 1 ? "result" : "results"}
							</span>
						</div>

						{/* Loading State */}
						{loading && searchResults.length === 0 && (
							<div className="products-loading">
								<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
									{Array.from({ length: 8 }).map((_, i) => (
										<div
											key={i}
											className="bg-white rounded-xl border-2 border-ink overflow-hidden animate-pulse">
											<div className="aspect-product rangeen-weave" />
											<div className="p-4">
												<div className="h-4 bg-secondary-100 rounded mb-2" />
												<div className="h-3 bg-secondary-100 rounded w-2/3" />
											</div>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Empty State */}
						{!loading && searchResults.length === 0 && (
							<div className="products-empty text-center py-12">
								<div className="text-secondary-300 mb-4">
									<svg
										className="mx-auto h-12 w-12"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
										/>
									</svg>
								</div>
								<h3 className="font-display text-xl text-ink mb-2">
									No results found
								</h3>
								<p className="text-secondary-400">
									Try adjusting your search or filters
								</p>
							</div>
						)}

						{/* Results Grid */}
						{searchResults.length > 0 && (
							<div className="products-grid">
								<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
									{searchResults.map((product) => (
										<ProductCardContainer
											key={product.p_id || product.id}
											version="v2"
											productV2={product}
											type="lg"
											settings={cardSettings || undefined}
											themeSlug="default"
										/>
									))}
								</div>

								{loading && searchResults.length > 0 && (
									<div className="products-loading-more flex justify-center mt-8">
										<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-magenta"></div>
									</div>
								)}

								{hasMore && !loading && (
									<div className="products-load-more text-center mt-8">
										<button
											onClick={loadMore || (() => {})}
											className="bg-magenta text-white px-8 py-3 rounded-full font-bold hover:bg-primary-600 transition-colors">
											Load More Results
										</button>
									</div>
								)}
							</div>
						)}
					</div>
				</div>

				{/* Mobile Filter Modal */}
				{showMobileFilter && (
					<div className="fixed inset-0 z-50 lg:hidden">
						<div
							className="fixed inset-0 bg-black bg-opacity-50"
							onClick={() => setShowMobileFilter(false)}
						/>
						<div className="fixed right-0 top-0 h-full w-80 bg-cream border-l-2 border-ink shadow-xl overflow-y-auto">
							<div className="p-4 border-b-2 border-ink">
								<div className="flex items-center justify-between">
									<h3 className="font-display text-xl text-ink">
										Filters
									</h3>
									<button
										onClick={() =>
											setShowMobileFilter(false)
										}
										className="text-ink hover:text-magenta transition-colors">
										<svg
											className="w-6 h-6"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24">
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M6 18L18 6M6 6l12 12"
											/>
										</svg>
									</button>
								</div>
							</div>
							<div className="p-4">
								<FilterSidebar
									brands={brands}
									categories={categories}
									attributes={filterAttributes}
									activeFilters={activeFilters}
									onFilterChange={handleFilterChange}
									className="border-0 p-0 bg-transparent shadow-none"
								/>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default SearchPage;
