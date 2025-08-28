// =============================================================================
// PRODUCT DESCRIPTION SECTION PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import Image from "next/image";
import React from "react";
// ProductCardContainer will be used for related products display
// import ProductCardContainer from "@/containers/product-card-container";
import { placeholderImage } from "@/lib/constant";
import { getImageArray } from "@/lib/product-utils";
import { getS3ImageUrl } from "@/lib/utils";
import { ProductItem } from "@/types/product";
import { ProductDescriptionSectionProps } from "@/types/single-prodduct";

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
		<div className="border-b border-gray-200 mb-6">
			<nav className="flex space-x-8 overflow-x-auto">
				{tabs.map((tab, index) => (
					<button
						key={tab.id}
						onClick={() => onTabClick(index)}
						className={`
							py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors
							${
								activeTab === index
									? "border-blue-500 text-blue-600"
									: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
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
				<h3 className="text-xl font-semibold text-gray-900 mb-4">
					Related Products
				</h3>
				<div className="space-y-4">
					{[...Array(3)].map((_, index) => (
						<div key={index} className="animate-pulse">
							<div className="bg-gray-300 h-20 rounded-lg"></div>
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
			<h3 className="text-xl font-semibold text-gray-900 mb-4">
				Related Products
			</h3>
			<div className="space-y-4">
				{products.slice(0, 5).map((product, index) => (
					<div
						key={index}
						className="flex gap-3 p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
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
								className="w-full h-full object-cover rounded-md"
								unoptimized
							/>
						</div>
						<div className="flex-1 min-w-0">
							<h4 className="text-sm font-medium text-gray-900 truncate">
								{product.name}
							</h4>
							<p className="text-xs text-gray-500 truncate">
								{product.category?.name}
							</p>
							<div className="flex items-center gap-2 mt-1">
								<span className="text-sm font-bold text-gray-900">
									৳
									{product.skus[0]?.discountedPrice?.toLocaleString()}
								</span>
								{product.skus[0]?.price >
									product.skus[0]?.discountedPrice && (
									<span className="text-xs text-gray-500 line-through">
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
			<div className="bg-white rounded-lg p-6 w-full max-w-md">
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-lg font-semibold text-gray-900">
						Write a Review
					</h3>
					<button
						onClick={onClose}
						className="text-gray-400 hover:text-gray-600 transition-colors">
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
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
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
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							placeholder="Write your review here..."></textarea>
					</div>

					<div className="flex gap-3">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
							Cancel
						</button>
						<button
							type="submit"
							className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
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
						<div className="min-h-[300px]">
							{tabs[activeTab] ? (
								<div>{tabs[activeTab].content()}</div>
							) : (
								<div className="flex items-center justify-center py-12">
									<p className="text-gray-500">
										No content available
									</p>
								</div>
							)}
						</div>

						{/* Loading States */}
						{descriptionLoading && (
							<div className="flex items-center justify-center py-8">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
							</div>
						)}

						{reviewsLoading &&
							activeTab ===
								tabs.findIndex(
									(tab) => tab.id === "reviews"
								) && (
								<div className="flex items-center justify-center py-8">
									<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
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
