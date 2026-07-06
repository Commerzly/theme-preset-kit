// =============================================================================
// PRODUCT DESCRIPTION SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	Image,
	React,
	placeholderImage,
	getImageArray,
	getS3ImageUrl,
	ProductItem,
	ProductDescriptionSectionProps,
} from "../imports";
// ProductCardContainer will be used for related products display
// import ProductCardContainer from "@/containers/product-card-container";

// Tab Navigation Component
const TabNavigation = ({
	tabs,
	activeTab,
	onTabClick,
}: {
	tabs: Array<{
		id: string;
		label: string;
		content: () => React.JSX.Element;
	}>;
	activeTab: number;
	onTabClick: (index: number) => void;
}) => {
	if (tabs.length <= 1) return null;

	return (
		<div className="border-b-2 border-ink mb-6">
			<nav className="flex space-x-8 overflow-x-auto">
				{tabs.map((tab, index) => (
					<button
						key={tab.id}
						onClick={() => onTabClick(index)}
						className={`
							py-3 px-1 -mb-0.5 border-b-2 font-display text-sm whitespace-nowrap transition-colors
							${
								activeTab === index
									? "border-magenta text-magenta"
									: "border-transparent text-secondary-400 hover:text-ink hover:border-ink/40"
							}
						`}>
						{tab.label}
					</button>
				))}
			</nav>
		</div>
	);
};

// Related Products Component
const RelatedProducts = ({
	products,
	isLoading,
}: {
	products: ProductItem[];
	isLoading: boolean;
}) => {
	if (isLoading) {
		return (
			<div className="lg:w-1/3">
				<h3 className="font-display text-xl text-ink mb-4">
					Related Products
				</h3>
				<div className="space-y-4">
					{[...Array(3)].map((_, index) => (
						<div key={index} className="animate-pulse">
							<div className="bg-secondary-200 h-20 rounded-xl"></div>
						</div>
					))}
				</div>
			</div>
		);
	}

	if (!products || products.length === 0) {
		return null;
	}

	console.log("Related products:", products);

	return (
		<div className="lg:w-1/3">
			<h3 className="font-display text-xl text-ink mb-4">
				Related Products
			</h3>
			<div className="space-y-4">
				{products.slice(0, 5).map((product, index) => (
					<div
						key={index}
						className="flex gap-3 p-3 border-2 border-ink rounded-xl bg-white hover:bg-cream transition-colors">
						<div className="flex-shrink-0 w-16 h-16">
							<Image
								src={
									getS3ImageUrl(
										getImageArray(product.thumbnail)[0]
									) || placeholderImage
								}
								alt={product.name}
								width={64}
								height={64}
								className="w-full h-full object-cover rounded-lg"
								unoptimized
							/>
						</div>
						<div className="flex-1 min-w-0">
							<h4 className="text-sm font-semibold text-ink truncate">
								{product.name}
							</h4>
							<p className="text-xs text-secondary-400 truncate">
								{product.category?.name}
							</p>
							<div className="flex items-center gap-2 mt-1">
								<span className="text-sm font-bold text-magenta">
									৳
									{product.skus[0]?.discountedPrice?.toLocaleString()}
								</span>
								{product.skus[0]?.price >
									product.skus[0]?.discountedPrice && (
									<span className="text-xs text-secondary-300 line-through">
										৳
										{product.skus[0]?.price?.toLocaleString()}
									</span>
								)}
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

// Review Form Component
const ReviewForm = ({
	onSubmit,
	onClose,
}: {
	onSubmit: (data: any) => void;
	onClose: () => void;
}) => {
	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const reviewData = {
			rating: parseInt(formData.get("rating") as string),
			comment: formData.get("comment") as string,
			first_name: formData.get("name") as string,
		};
		onSubmit(reviewData);
	};

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
			<div className="bg-white rounded-xl border-2 border-ink p-6 w-full max-w-md">
				<div className="flex justify-between items-center mb-4">
					<h3 className="font-display text-lg text-ink">
						Write a Review
					</h3>
					<button
						onClick={onClose}
						className="text-secondary-400 hover:text-magenta transition-colors">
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

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Your Name
						</label>
						<input
							type="text"
							name="name"
							required
							className="w-full px-3 py-2 border-2 border-ink rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
							placeholder="Enter your name"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Rating
						</label>
						<select
							name="rating"
							required
							className="w-full px-3 py-2 border-2 border-ink rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta">
							<option value="">Select rating</option>
							<option value="5">5 Stars - Excellent</option>
							<option value="4">4 Stars - Good</option>
							<option value="3">3 Stars - Average</option>
							<option value="2">2 Stars - Poor</option>
							<option value="1">1 Star - Terrible</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							Your Review
						</label>
						<textarea
							name="comment"
							required
							rows={4}
							className="w-full px-3 py-2 border-2 border-ink rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-magenta"
							placeholder="Write your review here..."></textarea>
					</div>

					<div className="flex gap-3">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 px-4 py-2.5 border-2 border-ink text-ink rounded-full font-bold hover:bg-ink hover:text-white transition-colors">
							Cancel
						</button>
						<button
							type="submit"
							className="flex-1 px-4 py-2.5 bg-magenta text-white rounded-full font-bold hover:bg-primary-600 transition-colors">
							Submit Review
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

// Main Product Description Section Component
const ProductDescriptionSection = ({
	product,
	tabs,
	activeTab,
	relatedProducts,
	descriptionLoading,
	reviewsLoading,
	relatedLoading,
	showReviewForm,
	sectionClasses,
	onTabClick,
	onCreateReview,
	onLoadMoreReviews,
	onCloseReviewForm,
}: ProductDescriptionSectionProps) => {
	return (
		<div className={sectionClasses}>
			<div className="container mx-auto px-4 py-8">
				<div className="flex flex-col lg:flex-row gap-8">
					{/* Main Content */}
					<div className="lg:w-2/3">
						{/* Tab Navigation */}
						<TabNavigation
							tabs={tabs}
							activeTab={activeTab}
							onTabClick={onTabClick}
						/>

						{/* Tab Content */}
						<div className="min-h-[300px] border-2 border-ink rounded-xl bg-cream p-6 prose prose-sm max-w-none prose-headings:font-display prose-headings:text-ink">
							{tabs[activeTab] ? (
								<div>{tabs[activeTab].content()}</div>
							) : (
								<div className="flex items-center justify-center py-12">
									<p className="text-secondary-400">
										No content available
									</p>
								</div>
							)}
						</div>

						{/* Loading States */}
						{descriptionLoading && (
							<div className="flex items-center justify-center py-8">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-magenta"></div>
							</div>
						)}

						{reviewsLoading &&
							activeTab ===
								tabs.findIndex(
									(tab) => tab.id === "reviews"
								) && (
								<div className="flex items-center justify-center py-8">
									<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-magenta"></div>
								</div>
							)}
					</div>

					{/* Related Products Sidebar */}
					<RelatedProducts
						products={relatedProducts}
						isLoading={relatedLoading}
					/>
				</div>
			</div>

			{/* Review Form Modal */}
			{showReviewForm && (
				<ReviewForm
					onSubmit={onCreateReview}
					onClose={onCloseReviewForm}
				/>
			)}
		</div>
	);
};

export default ProductDescriptionSection;
