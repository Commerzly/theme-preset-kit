// Product Row Skeleton
import React from 'react';

const ProductRowSkeleton = () => (
	<div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
		{[...Array(5)].map((_, index) => (
			<div key={index} className="animate-pulse">
				<div className="aspect-square bg-gray-200 rounded-lg mb-2"></div>
				<div className="h-4 bg-gray-200 rounded mb-1"></div>
				<div className="h-3 bg-gray-200 rounded w-2/3"></div>
			</div>
		))}
	</div>
);

export default ProductRowSkeleton;