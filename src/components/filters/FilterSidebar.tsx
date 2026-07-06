import React, { useState } from 'react';

// =============================================================================
// MOCK FILTER SIDEBAR FOR THEME PREVIEW
// =============================================================================
// Kit-local stand-in for app 03's `@/components/filters/FilterSidebar`.
// Same props contract — the real component wins at integration time.

interface FilterSidebarProps {
	brands: any[];
	attributes?: any;
	categories?: any[];
	activeFilters: any;
	onFilterChange: (filters: any) => void;
	className?: string;
	onClose?: () => void;
}

const FilterSidebar = ({
	brands,
	attributes,
	categories,
	activeFilters,
	onFilterChange,
	className = '',
	onClose,
}: FilterSidebarProps) => {
	const [priceMin, setPriceMin] = useState(
		activeFilters?.priceMin?.toString() || ''
	);
	const [priceMax, setPriceMax] = useState(
		activeFilters?.priceMax?.toString() || ''
	);

	return (
		<aside
			className={`bg-white border border-gray-200 rounded-lg p-4 shadow-soft ${className}`}
		>
			<div className="flex items-center justify-between mb-4">
				<h3 className="font-semibold text-gray-900">Filters</h3>
				{onClose && (
					<button
						type="button"
						onClick={onClose}
						className="text-gray-400 hover:text-gray-600"
					>
						×
					</button>
				)}
			</div>

			{categories && categories.length > 0 && (
				<div className="mb-6">
					<h4 className="text-sm font-medium text-gray-700 mb-2">
						Categories
					</h4>
					<ul className="space-y-1">
						{categories.map((category: any, index: number) => (
							<li key={category?.id ?? index}>
								<button
									type="button"
									className="text-sm text-gray-600 hover:text-primary-600"
									onClick={() =>
										onFilterChange({
											...activeFilters,
											category: category?.slug,
										})
									}
								>
									{category?.name || 'Category'}
								</button>
							</li>
						))}
					</ul>
				</div>
			)}

			{brands && brands.length > 0 && (
				<div className="mb-6">
					<h4 className="text-sm font-medium text-gray-700 mb-2">Brands</h4>
					<ul className="space-y-1">
						{brands.map((brand: any, index: number) => (
							<li key={brand?.id ?? index}>
								<label className="flex items-center gap-2 text-sm text-gray-600">
									<input
										type="checkbox"
										onChange={() =>
											onFilterChange({
												...activeFilters,
												brand: brand?.slug,
											})
										}
									/>
									{brand?.name || 'Brand'}
								</label>
							</li>
						))}
					</ul>
				</div>
			)}

			<div className="mb-2">
				<h4 className="text-sm font-medium text-gray-700 mb-2">Price</h4>
				<div className="flex items-center gap-2">
					<input
						type="number"
						value={priceMin}
						onChange={(e) => setPriceMin(e.target.value)}
						placeholder="Min"
						className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
					/>
					<span className="text-gray-400">—</span>
					<input
						type="number"
						value={priceMax}
						onChange={(e) => setPriceMax(e.target.value)}
						placeholder="Max"
						className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
					/>
				</div>
				<button
					type="button"
					className="mt-2 w-full bg-gray-900 text-white text-sm rounded py-1.5"
					onClick={() =>
						onFilterChange({
							...activeFilters,
							priceMin: priceMin ? Number(priceMin) : undefined,
							priceMax: priceMax ? Number(priceMax) : undefined,
						})
					}
				>
					Apply
				</button>
			</div>

			{attributes?.filters?.length ? (
				<p className="text-xs text-gray-400 mt-4">
					{attributes.filters.length} attribute filter(s) available
				</p>
			) : null}
		</aside>
	);
};

export default FilterSidebar;
