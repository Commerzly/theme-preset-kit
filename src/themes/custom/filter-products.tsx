// =============================================================================
// FILTER PRODUCTS PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	ProductRowSlider,
	SectionHeaderFilterContainer,
	getPageRoute,
	ProductActionService,
	FilterProductsProps,
} from "../imports";

// Loading Component
const FilterProductsLoading = () => (
	<div className="container mx-auto px-4">
		<div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
			{[...Array(5)].map((_, index) => (
				<div key={index} className="animate-pulse">
					<div className="aspect-product rangeen-weave rounded-xl border-2 border-ink mb-3"></div>
					<div className="h-4 bg-secondary-100 rounded mb-1"></div>
					<div className="h-3 bg-secondary-100 rounded w-2/3"></div>
				</div>
			))}
		</div>
	</div>
);

// Error Component
const FilterProductsError = ({ error }: { error: any }) => (
	<div className="container mx-auto px-4">
		<div className="text-center py-8">
			<p className="text-ink font-semibold mb-4">Failed to load products</p>
			<button
				onClick={() => window.location.reload()}
				className="bg-magenta text-white px-6 py-3 rounded-full font-bold hover:bg-primary-600 transition-colors">
				Try Again
			</button>
		</div>
	</div>
);

// Main FilterProducts Component
const FilterProducts = ({
	products,
	tabs,
	selectedIndex,
	loading,
	error,
	sectionClasses,
	settings,
	widgetId,
	onTabChange,
	onTabLinkClick,
}: FilterProductsProps) => {
	// Show error state
	if (error && !loading) {
		return (
			<div className={sectionClasses}>
				<FilterProductsError error={error} />
			</div>
		);
	}

	// Get current tab link info
	const currentTab = tabs[selectedIndex];
	const tabLink = currentTab?.link
		? getPageRoute(
				currentTab.link.urlType || "custom",
				currentTab.link.url || ""
		  )
		: "";

	return (
		<div className={sectionClasses}>
			<SectionHeaderFilterContainer
				filterItems={tabs}
				index={widgetId}
				title={tabs[selectedIndex]?.name || ""}
				link={tabLink}
				btnText={currentTab?.link?.hyperLinkText}
				filterIndex={selectedIndex}
				setFilterIndex={onTabChange}
				settings={settings}
			/>

			<div className="container mx-auto px-4 py-6">
				{loading && products.length === 0 ? (
					<FilterProductsLoading />
				) : (
					<ProductRowSlider
						products={products}
						loading={loading}
						settings={settings}
						animated={true}
						uid={`filter-${widgetId}`}
						colLimit={5}
						onProductClick={(product) => {
							ProductActionService.product.viewProduct(
								product.slug
							);
						}}
					/>
				)}
			</div>
		</div>
	);
};

export default FilterProducts;
