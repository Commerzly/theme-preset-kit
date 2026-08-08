// themes/default/category-page.tsx
import {
	CategoryPageProps,
	getImageArray,
	getS3ImageUrl,
	ProductItemV2,
	Image,
	Link,
	useEffect,
	useState, sanitizeHtml} from "../imports";

// Breadcrumb Component
const Breadcrumb = ({
	category,
	onBreadcrumbClick,
}: {
	category: any;
	onBreadcrumbClick: (path: string) => void;
}) => {
	const breadcrumbs = [
		{ name: "Home", path: "/" },
		{ name: "Categories", path: "/categories" },
		{
			name: category?.name || "Category",
			path: `/category/${category?.slug}`,
		},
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
					<button
						onClick={() => onBreadcrumbClick(crumb.path)}
						className={`hover:text-magenta transition-colors ${
							index === breadcrumbs.length - 1
								? "text-ink font-semibold"
								: ""
						}`}>
						{crumb.name}
					</button>
				</div>
			))}
		</nav>
	);
};

// Category Header Component
const CategoryHeader = ({
	category,
	totalProducts,
}: {
	category: any;
	totalProducts: number;
}) => {
	if (!category) return null;

	return (
		<div className="category-header mb-10">
			<div className="flex items-start space-x-6">
				{category.logo && (
					<div className="category-image flex-shrink-0 w-24 h-24 rangeen-weave border-2 border-ink rounded-xl overflow-hidden">
						<Image
							src={getS3ImageUrl(category.logo)}
							alt={category.name}
							width={96}
							height={96}
							className="w-full h-full object-contain"
						/>
					</div>
				)}

				<div className="category-info flex-1">
					<div className="kicker mb-2">Shop the collection</div>
					<h1 className="category-title font-display text-4xl md:text-5xl text-ink tracking-tight mb-3">
						{category.name}
					</h1>

					<p className="category-count text-secondary-400 font-semibold mb-4">
						{totalProducts} styles found
					</p>

					{category.description && (
						<div
							className="category-description text-secondary-400 prose max-w-none"
							dangerouslySetInnerHTML={{
								__html: sanitizeHtml(category.description),
							}}
						/>
					)}
				</div>
			</div>
		</div>
	);
};

// Subcategories Component
const SubcategoriesSection = ({
	subcategories,
	onCategoryClick,
}: {
	subcategories: any[];
	onCategoryClick: (slug: string) => void;
}) => {
	if (!subcategories || subcategories.length === 0) return null;

	const tileStyles = [
		{
			card: "bg-magenta text-white border-ink",
			kicker: "MOST LOVED",
			kickerColor: "text-white/80",
			sub: "text-white/80",
		},
		{
			card: "bg-accent text-white border-ink",
			kicker: "EID READY",
			kickerColor: "text-white/80",
			sub: "text-white/80",
		},
		{
			card: "bg-white text-ink border-ink",
			kicker: "NEW IN",
			kickerColor: "text-magenta",
			sub: "text-secondary-400",
		},
	];

	return (
		<div className="subcategories-section mb-12">
			<div className="mb-6">
				<div className="kicker mb-2">Browse the edit</div>
				<h2 className="font-display text-3xl md:text-4xl text-ink tracking-tight">
					Shop by category
				</h2>
			</div>

			<div className="subcategories-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
				{subcategories.map((subcat, index) => {
					const style = tileStyles[index % tileStyles.length];
					return (
						<button
							key={subcat.id}
							onClick={() => onCategoryClick(subcat.slug)}
							className={`subcategory-item flex flex-col items-start rounded-xl border-2 p-5 text-left transition-transform hover:-translate-y-0.5 group ${style.card}`}>
							<span
								className={`text-2xs font-bold uppercase tracking-[0.18em] mb-3 ${style.kickerColor}`}>
								{style.kicker}
							</span>
							{subcat.logo && (
								<div className="subcategory-image w-12 h-12 mb-3 bg-white/85 rounded-lg overflow-hidden border-2 border-ink">
									<Image
										src={subcat.logo}
										alt={subcat.name}
										width={48}
										height={48}
										className="w-full h-full object-contain group-hover:scale-105 transition-transform"
									/>
								</div>
							)}
							<span className="subcategory-name font-display text-lg leading-tight">
								{subcat.name}
							</span>
							<span
								className={`mt-1 text-xs font-semibold ${style.sub}`}>
								Shop the edit →
							</span>
						</button>
					);
				})}
			</div>
		</div>
	);
};

// Filter Sidebar Component
const FilterSidebar = ({
	brands,
	attributes,
	activeFilters,
	onFilterChange,
	className = "",
}: {
	brands: any[];
	attributes: any;
	activeFilters: any;
	onFilterChange: (filters: any) => void;
	className?: string;
}) => {
	const [openSections, setOpenSections] = useState<string[]>([
		"brands",
		"price",
	]);
	const [priceRange, setPriceRange] = useState({
		min: activeFilters.priceMin || "",
		max: activeFilters.priceMax || "",
	});
	const [priceError, setPriceError] = useState("");

	const toggleSection = (section: string) => {
		setOpenSections((prev) =>
			prev.includes(section)
				? prev.filter((s) => s !== section)
				: [...prev, section]
		);
	};

	const handleBrandFilter = (brandSlug: string) => {
		const currentBrands = activeFilters.brands || [];
		const newBrands = currentBrands.includes(brandSlug)
			? currentBrands.filter((b: string) => b !== brandSlug)
			: [...currentBrands, brandSlug];

		onFilterChange({ ...activeFilters, brands: newBrands });
	};

	const validateAndSetPriceFilter = (min: string, max: string) => {
		setPriceError("");

		const minNum = min ? parseFloat(min) : 0;
		const maxNum = max ? parseFloat(max) : undefined;

		// Validation
		if (min && isNaN(minNum)) {
			setPriceError("Invalid minimum price");
			return;
		}

		if (max && (maxNum === undefined || isNaN(maxNum))) {
			setPriceError("Invalid maximum price");
			return;
		}

		if (minNum < 0) {
			setPriceError("Price cannot be negative");
			return;
		}

		if (maxNum !== undefined && maxNum <= 0) {
			setPriceError("Maximum price must be greater than 0");
			return;
		}

		if (maxNum !== undefined && minNum >= maxNum) {
			setPriceError("Maximum price must be greater than minimum price");
			return;
		}

		// Apply filter
		const filters = { ...activeFilters };
		if (min) {
			filters.priceMin = minNum;
		} else {
			delete filters.priceMin;
		}

		if (max && maxNum !== undefined) {
			filters.priceMax = maxNum;
		} else {
			delete filters.priceMax;
		}

		onFilterChange(filters);
	};

	const handlePriceInputChange = (type: "min" | "max", value: string) => {
		const newPriceRange = { ...priceRange, [type]: value };
		setPriceRange(newPriceRange);

		// Debounce validation and filter application
		clearTimeout((window as any).priceFilterTimeout);
		(window as any).priceFilterTimeout = setTimeout(() => {
			validateAndSetPriceFilter(newPriceRange.min, newPriceRange.max);
		}, 500);
	};

	const clearPriceFilter = () => {
		setPriceRange({ min: "", max: "" });
		setPriceError("");
		const filters = { ...activeFilters };
		delete filters.priceMin;
		delete filters.priceMax;
		onFilterChange(filters);
	};

	const formatCurrency = (value: string) => {
		if (!value || isNaN(parseFloat(value))) return value;
		return parseFloat(value).toLocaleString();
	};

	// Sync local state with activeFilters prop
	useEffect(() => {
		setPriceRange({
			min: activeFilters.priceMin?.toString() || "",
			max: activeFilters.priceMax?.toString() || "",
		});
	}, [activeFilters.priceMin, activeFilters.priceMax]);

	return (
		<div
			className={`filter-sidebar bg-white rounded-xl border-2 border-ink p-6 sticky top-4 ${className}`}>
			<h3 className="filter-title font-display text-xl text-ink mb-6">
				Filters
			</h3>

			{/* Active Filters */}
			{Object.keys(activeFilters).length > 0 && (
				<div className="active-filters mb-6">
					<div className="flex items-center justify-between mb-3">
						<h4 className="text-sm font-bold text-ink">
							Active Filters
						</h4>
						<button
							onClick={() => onFilterChange({})}
							className="text-2xs font-bold uppercase tracking-wide px-3 py-1 rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-white transition-colors">
							Clear All
						</button>
					</div>

					<div className="filter-tags flex flex-wrap gap-2">
						{activeFilters.brands?.map((brand: string) => (
							<span
								key={brand}
								className="filter-tag inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-magenta text-white">
								{brand}
								<button
									onClick={() => handleBrandFilter(brand)}
									className="ml-1 hover:text-white/70">
									×
								</button>
							</span>
						))}
					</div>
				</div>
			)}

			{/* Brands Filter */}
			{brands && brands.length > 0 && (
				<div className="filter-section mb-6">
					<button
						onClick={() => toggleSection("brands")}
						className="filter-section-header w-full flex items-center justify-between py-2 text-sm font-bold text-ink hover:text-magenta transition-colors">
						Brands
						<svg
							className={`w-4 h-4 transition-transform ${
								openSections.includes("brands")
									? "rotate-180"
									: ""
							}`}
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24">
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 9l-7 7-7-7"
							/>
						</svg>
					</button>

					{openSections.includes("brands") && (
						<div className="filter-options mt-3 space-y-2 max-h-48 overflow-y-auto">
							{brands.map((brand) => (
								<label
									key={brand.id}
									className="flex items-center space-x-3 cursor-pointer">
									<input
										type="checkbox"
										checked={
											activeFilters.brands?.includes(
												brand.slug
											) || false
										}
										onChange={() =>
											handleBrandFilter(brand.slug)
										}
										className="rounded border-2 border-ink text-magenta focus:ring-magenta"
									/>
									<span className="text-sm font-medium text-ink">
										{brand.name}
									</span>
								</label>
							))}
						</div>
					)}
				</div>
			)}

			{/* Price Range Filter */}
			<div className="filter-section mb-6">
				<div className="flex items-center justify-between">
					<button
						onClick={() => toggleSection("price")}
						className="filter-section-header flex items-center py-2 text-sm font-bold text-ink hover:text-magenta transition-colors">
						Price Range
						<svg
							className={`w-4 h-4 ml-2 transition-transform ${
								openSections.includes("price")
									? "rotate-180"
									: ""
							}`}
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24">
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 9l-7 7-7-7"
							/>
						</svg>
					</button>

					{(activeFilters.priceMin || activeFilters.priceMax) && (
						<button
							onClick={clearPriceFilter}
							className="text-2xs font-bold uppercase tracking-wide px-3 py-1 rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-white transition-colors">
							Clear
						</button>
					)}
				</div>

				{openSections.includes("price") && (
					<div className="filter-options mt-4">
						{/* Price Input Fields */}
						<div className="space-y-3">
							<div className="flex space-x-3">
								<div className="flex-1">
									<label className="block text-xs font-semibold text-secondary-400 mb-1">
										Min Price
									</label>
									<div className="relative">
										<span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 text-sm">
											৳
										</span>
										<input
											type="text"
											placeholder="0"
											value={priceRange.min}
											onChange={(e) => {
												const value =
													e.target.value.replace(
														/[^0-9.]/g,
														""
													);
												handlePriceInputChange(
													"min",
													value
												);
											}}
											className={`w-full pl-8 pr-3 py-2 border-2 rounded-full text-sm text-ink focus:outline-none focus:ring-2 focus:ring-magenta ${
												priceError
													? "border-red-400 focus:ring-red-500"
													: "border-ink"
											}`}
										/>
									</div>
								</div>

								<div className="flex items-end">
									<div className="w-8 h-0.5 bg-ink mb-4"></div>
								</div>

								<div className="flex-1">
									<label className="block text-xs font-semibold text-secondary-400 mb-1">
										Max Price
									</label>
									<div className="relative">
										<span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 text-sm">
											৳
										</span>
										<input
											type="text"
											placeholder="Any"
											value={priceRange.max}
											onChange={(e) => {
												const value =
													e.target.value.replace(
														/[^0-9.]/g,
														""
													);
												handlePriceInputChange(
													"max",
													value
												);
											}}
											className={`w-full pl-8 pr-3 py-2 border-2 rounded-full text-sm text-ink focus:outline-none focus:ring-2 focus:ring-magenta ${
												priceError
													? "border-red-400 focus:ring-red-500"
													: "border-ink"
											}`}
										/>
									</div>
								</div>
							</div>

							{/* Error Message */}
							{priceError && (
								<div className="text-xs text-red-600 mt-1 flex items-center">
									<svg
										className="w-3 h-3 mr-1"
										fill="currentColor"
										viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
											clipRule="evenodd"
										/>
									</svg>
									{priceError}
								</div>
							)}

							{/* Current Range Display */}
							{(activeFilters.priceMin ||
								activeFilters.priceMax) &&
								!priceError && (
									<div className="mt-3 p-2 bg-cream border-2 border-ink rounded-lg">
										<div className="text-xs text-ink">
											<span className="font-bold">
												Current range:
											</span>
											<span className="ml-1 font-semibold">
												৳
												{activeFilters.priceMin
													? formatCurrency(
															activeFilters.priceMin.toString()
													  )
													: "0"}{" "}
												- ৳
												{activeFilters.priceMax
													? formatCurrency(
															activeFilters.priceMax.toString()
													  )
													: "∞"}
											</span>
										</div>
									</div>
								)}

							{/* Quick Price Range Buttons */}
							<div className="mt-4">
								<div className="text-xs font-semibold text-secondary-400 mb-2">
									Quick ranges:
								</div>
								<div className="grid grid-cols-2 gap-2">
									{[
										{
											label: "Under ৳1,000",
											min: "",
											max: "1000",
										},
										{
											label: "৳1,000 - ৳2,500",
											min: "1000",
											max: "2500",
										},
										{
											label: "৳2,500 - ৳5,000",
											min: "2500",
											max: "5000",
										},
										{
											label: "Over ৳5,000",
											min: "5000",
											max: "",
										},
									].map((range) => {
										const isActive =
											(range.min === ""
												? !activeFilters.priceMin
												: activeFilters.priceMin ===
												  parseFloat(range.min)) &&
											(range.max === ""
												? !activeFilters.priceMax
												: activeFilters.priceMax ===
												  parseFloat(range.max));

										return (
											<button
												key={range.label}
												onClick={() => {
													setPriceRange({
														min: range.min,
														max: range.max,
													});
													validateAndSetPriceFilter(
														range.min,
														range.max
													);
												}}
												className={`px-3 py-1.5 text-xs font-semibold rounded-full border-2 transition-colors ${
													isActive
														? "bg-magenta border-ink text-white"
														: "bg-white border-ink text-ink hover:bg-cream"
												}`}>
												{range.label}
											</button>
										);
									})}
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

// Sort Dropdown Component
const SortDropdown = ({
	activeSort,
	onSortChange,
}: {
	activeSort: any;
	onSortChange: (sort: any) => void;
}) => {
	const sortOptions = [
		{ value: "newest", label: "Newest First" },
		{ value: "price-low", label: "Price: Low to High" },
		{ value: "price-high", label: "Price: High to Low" },
		{ value: "name", label: "Name A-Z" },
	];

	return (
		<div className="sort-dropdown">
			<label className="text-sm font-semibold text-ink mr-3">
				Sort by:
			</label>
			<select
				value={activeSort || "newest"}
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

// Products Grid Component
const ProductsGrid = ({
	products,
	loading,
	totalProducts,
	onLoadMore,
}: {
	products: ProductItemV2[];
	loading: boolean;
	totalProducts: number;
	onLoadMore: (page: number) => void;
}) => {
	if (loading && products.length === 0) {
		return (
			<div className="products-loading">
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
		);
	}

	if (!loading && products.length === 0) {
		return (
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
							d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-4h-2M7 9h10"
						/>
					</svg>
				</div>
				<h3 className="font-display text-xl text-ink mb-2">
					No products found
				</h3>
				<p className="text-secondary-400">
					Try adjusting your filters or search terms
				</p>
			</div>
		);
	}

	return (
		<div className="products-grid">
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
				{products.map((product) => (
					<Link
						key={product.p_id}
						href={`/product/${product.slug}`}
						className="product-card group bg-white rounded-xl border-2 border-ink overflow-hidden transition-transform hover:-translate-y-0.5">
						<div className="product-image relative aspect-product rangeen-weave overflow-hidden">
							<Image
								src={getS3ImageUrl(
									getImageArray(product.thumbnail)[0]
								)}
								alt={product.name}
								width={300}
								height={300}
								className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
							/>
							{product.price &&
								product.price >
									product.discounted_price && (
									<span className="absolute top-3 left-3 bg-magenta text-white text-2xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
										Sale
									</span>
								)}
							<span
								aria-hidden="true"
								className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white border-2 border-ink flex items-center justify-center text-sm">
								♡
							</span>
						</div>

						<div className="product-info p-4">
							<h3 className="product-name text-sm font-semibold text-ink mb-2 line-clamp-2">
								{product.name}
							</h3>
							<div className="product-price flex items-baseline gap-2">
								<span className="text-base font-bold text-ink">
									${product.price}
								</span>
								{product.price &&
									product.price >
										product.discounted_price && (
										<span className="text-sm text-secondary-300 line-through">
											${product.discounted_price}
										</span>
									)}
							</div>
						</div>
					</Link>
				))}
			</div>

			{loading && products.length > 0 && (
				<div className="products-loading-more flex justify-center mt-8">
					<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-magenta"></div>
				</div>
			)}

			{products.length < totalProducts && !loading && (
				<div className="products-load-more text-center mt-8">
					<button
						onClick={() =>
							onLoadMore(Math.ceil(products.length / 20) + 1)
						}
						className="bg-magenta text-white px-8 py-3 rounded-full font-bold hover:bg-primary-600 transition-colors">
						Load More Products
					</button>
				</div>
			)}
		</div>
	);
};

// Main Category Page Component
const CategoryPage = ({
	category,
	subcategories,
	products,
	totalProducts,
	productsLoading,
	brands,
	attributes,
	categoryLoading,
	error,
	onFilterChange,
	onProductLoadMore,
	onBreadcrumbClick,
	activeFilters,
	metaData,
}: CategoryPageProps) => {
	const [showMobileFilter, setShowMobileFilter] = useState(false);

	if (categoryLoading) {
		return (
			<div className="category-page-loading min-h-screen bg-cream">
				<div className="container mx-auto px-4 py-8">
					<div className="animate-pulse">
						<div className="h-8 bg-secondary-100 rounded w-1/3 mb-6" />
						<div className="h-12 bg-secondary-100 rounded w-1/2 mb-4" />
						<div className="h-4 bg-secondary-100 rounded w-1/4 mb-8" />
						<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
							{Array.from({ length: 8 }).map((_, i) => (
								<div
									key={i}
									className="bg-white rounded-xl border-2 border-ink overflow-hidden">
									<div className="aspect-product rangeen-weave" />
									<div className="p-4">
										<div className="h-4 bg-secondary-100 rounded mb-2" />
										<div className="h-3 bg-secondary-100 rounded w-2/3" />
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="category-page-error min-h-screen bg-cream flex items-center justify-center">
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
		<div className="category-page bg-cream min-h-screen">
			<div className="container mx-auto px-4 py-8">
				<Breadcrumb
					category={category}
					onBreadcrumbClick={onBreadcrumbClick || (() => {})}
				/>

				<CategoryHeader
					category={category}
					totalProducts={totalProducts || 0}
				/>

				<SubcategoriesSection
					subcategories={subcategories || []}
					onCategoryClick={(slug) =>
						(onBreadcrumbClick || (() => {}))(`/category/${slug}`)
					}
				/>

				<div className="category-content grid grid-cols-1 lg:grid-cols-4 gap-8">
					{/* Desktop Filter Sidebar */}
					<div className="hidden lg:block">
						<FilterSidebar
							brands={brands || []}
							attributes={attributes || {}}
							activeFilters={activeFilters}
							onFilterChange={onFilterChange}
						/>
					</div>

					{/* Products Section */}
					<div className="lg:col-span-3">
						<div className="products-header flex items-center justify-between mb-6">
							<div className="flex items-center space-x-4">
								<SortDropdown
									activeSort={activeFilters.sortBy}
									onSortChange={(sort) =>
										onFilterChange({
											...activeFilters,
											sortBy: sort,
										})
									}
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
								{totalProducts || 0} products
							</span>
						</div>

						<ProductsGrid
							products={products}
							loading={productsLoading || false}
							totalProducts={totalProducts || 0}
							onLoadMore={onProductLoadMore || (() => {})}
						/>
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
									brands={brands || []}
									attributes={attributes || {}}
									activeFilters={activeFilters}
									onFilterChange={onFilterChange}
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

export default CategoryPage;
