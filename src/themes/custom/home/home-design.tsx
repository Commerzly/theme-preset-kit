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
        <div className="min-h-screen bg-cream text-ink">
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
                                <div className="absolute inset-0 bg-[#d6006e]/60 flex items-center justify-center">
                                    <div className="text-center text-white px-4">
                                        <h1
                                            className="text-4xl md:text-7xl font-display leading-[0.96] tracking-tight uppercase mb-4"
                                            style={{
                                                fontFamily:
                                                    '"Archivo Black",Archivo,sans-serif',
                                            }}>
                                            {banner.title}
                                        </h1>
                                        {banner.description && (
                                            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto opacity-95">
                                                {banner.description}
                                            </p>
                                        )}
                                        {banner.cta && (
                                            <button className="px-8 py-3.5 bg-white text-magenta rounded-full hover:bg-cream transition-colors text-base font-bold">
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
                        <div className="flex justify-between items-end gap-4 mb-8">
                            <h2
                                className="text-3xl md:text-4xl font-display tracking-tight text-ink"
                                style={{
                                    fontFamily:
                                        '"Archivo Black",Archivo,sans-serif',
                                }}>
                                Shop by category
                            </h2>
                            <button
                                onClick={onViewAllCategories}
                                className="shrink-0 text-sm font-bold text-magenta border-b-2 border-magenta"
                            >
                                View all →
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
                            {categories.slice(0, 6).map((category) => (
                                <div
                                    key={category.id}
                                    onClick={() => onCategoryClick(category)}
                                    className="bg-white rounded-xl border-2 border-ink p-4 text-center cursor-pointer transition-transform hover:-translate-y-0.5"
                                >
                                    <div className="aspect-[3/4] mb-3 overflow-hidden rounded-lg rangeen-weave">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-bold text-ink text-sm md:text-base">
                                        {category.name}
                                    </h3>
                                    {category.productCount && (
                                        <p className="text-xs text-[#8a7a6c] mt-1">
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
                        <div className="flex justify-between items-end gap-4 mb-8">
                            <h2
                                className="text-3xl md:text-4xl font-display tracking-tight text-ink"
                                style={{
                                    fontFamily:
                                        '"Archivo Black",Archivo,sans-serif',
                                }}>
                                New this week
                            </h2>
                            <button
                                onClick={onViewAllProducts}
                                className="shrink-0 text-sm font-bold text-magenta border-b-2 border-magenta"
                            >
                                View all →
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {featuredProducts.slice(0, 8).map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-xl border-2 border-ink overflow-hidden transition-transform hover:-translate-y-0.5"
                                >
                                    <div className="relative aspect-[3/4] overflow-hidden rangeen-weave">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover cursor-pointer"
                                            onClick={() => onProductClick(product)}
                                        />
                                        {product.isNew && (
                                            <span className="absolute top-3 left-3 px-3 py-1 bg-magenta text-white text-xs font-bold uppercase tracking-wide rounded-full">
                                                New
                                            </span>
                                        )}
                                        {product.isOnSale && (
                                            <span className="absolute top-3 left-3 px-3 py-1 bg-ink text-white text-xs font-bold uppercase tracking-wide rounded-full">
                                                Sale
                                            </span>
                                        )}
                                        <button
                                            onClick={() => onWishlistToggle(product.id)}
                                            className="absolute top-3 right-3 p-2 bg-white border-2 border-ink rounded-full hover:bg-magenta hover:text-white transition-all"
                                        >
                                            ♡
                                        </button>
                                    </div>

                                    <div className="p-4">
                                        <h3
                                            className="font-bold text-ink mb-2 cursor-pointer hover:text-magenta transition-colors line-clamp-2"
                                            onClick={() => onProductClick(product)}
                                        >
                                            {product.name}
                                        </h3>

                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center space-x-2">
                                                <span className="text-lg font-bold text-ink">
                                                    ৳{(product.price || 0).toFixed(2)}
                                                </span>
                                                {product.originalPrice && product.originalPrice > (product.price || 0) && (
                                                    <span className="text-sm text-[#9a8c80] line-through">
                                                        ৳{product.originalPrice.toFixed(2)}
                                                    </span>
                                                )}
                                            </div>
                                            {product.discount && (
                                                <span className="text-sm text-magenta font-bold">
                                                    -{product.discount}%
                                                </span>
                                            )}
                                        </div>

                                        {product.rating && (
                                            <div className="flex items-center mb-3">
                                                <div className="flex text-magenta text-sm">
                                                    {"★".repeat(Math.floor(product.rating))}
                                                    {"☆".repeat(5 - Math.floor(product.rating))}
                                                </div>
                                                {product.reviewCount && (
                                                    <span className="ml-2 text-sm text-[#8a7a6c]">
                                                        ({product.reviewCount})
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <button
                                            onClick={() => onAddToCart(product.id)}
                                            disabled={isLoading}
                                            className="w-full px-4 py-2.5 bg-magenta text-white rounded-full font-bold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isLoading ? "Adding..." : "Add to cart"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Newsletter Section */}
                <section className="mb-12 bg-magenta text-white rounded-xl p-8 md:p-12 text-center">
                    <h2
                        className="text-3xl md:text-4xl font-display tracking-tight mb-4"
                        style={{
                            fontFamily:
                                '"Archivo Black",Archivo,sans-serif',
                        }}>
                        Get ৳200 off your first order
                    </h2>
                    <p className="opacity-90 mb-6 max-w-2xl mx-auto">
                        Join the list for new drops, secret sales and styling notes. No spam, promise.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 px-5 py-3 rounded-full bg-white/15 border border-white/50 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/60 focus:border-transparent"
                        />
                        <button className="px-7 py-3 bg-ink text-white rounded-full font-bold hover:bg-black transition-colors">
                            Sign up
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
};