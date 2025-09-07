"use client";

import {
	Banner,
	Product,
	Category,
} from "../../imports";

export interface HomeDesignProps {
    banners: Banner[];
    featuredProducts: Product[];
    categories: Category[];
    currentBannerIndex: number;
    isLoading: boolean;
    onBannerNavigation: (index: number) => void;
    onBannerClick: (banner: Banner) => void;
    onProductClick: (product: Product) => void;
    onCategoryClick: (category: Category) => void;
    onViewAllProducts: () => void;
    onViewAllCategories: () => void;
    onAddToCart: (productId: number) => void;
    onWishlistToggle: (productId: number) => void;
}

export const HomeDesign = ({
    banners,
    featuredProducts,
    categories,
    currentBannerIndex,
    isLoading,
    onBannerNavigation,
    onBannerClick,
    onProductClick,
    onCategoryClick,
    onViewAllProducts,
    onViewAllCategories,
    onAddToCart,
    onWishlistToggle,
}: HomeDesignProps) => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Banner Section */}
            {banners.length > 0 && (
                <section className="relative mb-12">
                    <div className="relative h-96 md:h-[500px] overflow-hidden">
                        {banners.map((banner, index) => (
                            <div
                                key={banner.id}
                                className={`absolute inset-0 transition-opacity duration-500 ${
                                    index === currentBannerIndex ? "opacity-100" : "opacity-0"
                                }`}
                                onClick={() => onBannerClick(banner)}
                            >
                                <img
                                    src={banner.image}
                                    alt={banner.title}
                                    className="w-full h-full object-cover cursor-pointer"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                                    <div className="text-center text-white px-4">
                                        <h1 className="text-3xl md:text-5xl font-bold mb-4">{banner.title}</h1>
                                        {banner.description && (
                                            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
                                                {banner.description}
                                            </p>
                                        )}
                                        {banner.cta && (
                                            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium">
                                                {banner.cta}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Banner Navigation Dots */}
                    {banners.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {banners.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => onBannerNavigation(index)}
                                    className={`w-3 h-3 rounded-full transition-colors ${
                                        index === currentBannerIndex ? "bg-white" : "bg-white/50"
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </section>
            )}

            <div className="container mx-auto px-4">
                {/* Categories Section */}
                {categories.length > 0 && (
                    <section className="mb-12">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Shop by Category
                            </h2>
                            <button
                                onClick={onViewAllCategories}
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                View All →
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
                            {categories.slice(0, 6).map((category) => (
                                <div
                                    key={category.id}
                                    onClick={() => onCategoryClick(category)}
                                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center cursor-pointer hover:shadow-md transition-shadow"
                                >
                                    <div className="aspect-square mb-3 overflow-hidden rounded-lg">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-medium text-gray-900 text-sm md:text-base">
                                        {category.name}
                                    </h3>
                                    {category.productCount && (
                                        <p className="text-xs text-gray-500 mt-1">
                                            {category.productCount} products
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Featured Products Section */}
                {featuredProducts.length > 0 && (
                    <section className="mb-12">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Featured Products
                            </h2>
                            <button
                                onClick={onViewAllProducts}
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                View All →
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {featuredProducts.slice(0, 8).map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                                >
                                    <div className="relative aspect-square overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover cursor-pointer"
                                            onClick={() => onProductClick(product)}
                                        />
                                        {product.isNew && (
                                            <span className="absolute top-2 left-2 px-2 py-1 bg-green-600 text-white text-xs font-medium rounded">
                                                New
                                            </span>
                                        )}
                                        {product.isOnSale && (
                                            <span className="absolute top-2 right-2 px-2 py-1 bg-red-600 text-white text-xs font-medium rounded">
                                                Sale
                                            </span>
                                        )}
                                        <button
                                            onClick={() => onWishlistToggle(product.id)}
                                            className="absolute top-2 right-2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
                                        >
                                            ♡
                                        </button>
                                    </div>

                                    <div className="p-4">
                                        <h3
                                            className="font-medium text-gray-900 mb-2 cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
                                            onClick={() => onProductClick(product)}
                                        >
                                            {product.name}
                                        </h3>
                                        
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg font-bold text-gray-900">
                                                    ${(product.price || 0).toFixed(2)}
                                                </span>
                                                {product.originalPrice && product.originalPrice > (product.price || 0) && (
                                                    <span className="text-sm text-gray-500 line-through">
                                                        ${product.originalPrice.toFixed(2)}
                                                    </span>
                                                )}
                                            </div>
                                            {product.discount && (
                                                <span className="text-sm text-red-600 font-medium">
                                                    -{product.discount}%
                                                </span>
                                            )}
                                        </div>

                                        {product.rating && (
                                            <div className="flex items-center mb-3">
                                                <div className="flex text-yellow-400 text-sm">
                                                    {"★".repeat(Math.floor(product.rating))}
                                                    {"☆".repeat(5 - Math.floor(product.rating))}
                                                </div>
                                                {product.reviewCount && (
                                                    <span className="ml-2 text-sm text-gray-500">
                                                        ({product.reviewCount})
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <button
                                            onClick={() => onAddToCart(product.id)}
                                            disabled={isLoading}
                                            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isLoading ? "Adding..." : "Add to Cart"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Newsletter Section */}
                <section className="mb-12 bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        Stay Updated
                    </h2>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        Subscribe to our newsletter and be the first to know about new products, special offers, and exclusive deals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};