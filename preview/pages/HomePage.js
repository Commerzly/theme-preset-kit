import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import mockProducts from '../mock-data/products.json';
import mockCategories from '../mock-data/categories.json';
// After copying components from src/themes/default, import them here:
// import Header from '@theme/header';
// import Footer from '@theme/footer';
// import HeroSection from '@theme/hero-section';
// import FeaturedProducts from '@theme/featured-products';
// import PopularProducts from '@theme/popular-products';
// import TrendingProducts from '@theme/trending-products';
// import BannersSection from '@theme/banners-section';
// import CategorySlider from '@theme/category-slider';
export const HomePage = () => {
    return (_jsx("div", { className: "home-page", children: _jsxs("div", { style: { padding: '2rem' }, children: [_jsx("h1", { children: "Home Page Preview" }), _jsx("section", { style: { marginTop: '2rem' }, children: _jsxs("p", { style: {
                            padding: '2rem',
                            background: '#fef3c7',
                            borderRadius: '8px',
                            border: '2px dashed #fbbf24',
                            color: '#78350f'
                        }, children: ["\u26A0\uFE0F ", _jsx("strong", { children: "Setup Required:" }), " Copy all components from ", _jsx("code", { children: "src/themes/default" }), " to ", _jsx("code", { children: "src/themes/custom" }), " to see the actual theme components.", _jsx("br", {}), _jsx("br", {}), _jsx("code", { children: "cp -r ../store-fronted/src/themes/default/* ./src/themes/custom/" })] }) }), _jsxs("section", { style: { marginTop: '2rem' }, children: [_jsx("h2", { children: "Hero Section" }), _jsx("div", { style: {
                                height: '400px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white'
                            }, children: _jsxs("div", { style: { textAlign: 'center' }, children: [_jsx("h1", { style: { fontSize: '3rem', marginBottom: '1rem' }, children: "Welcome to Your Store" }), _jsx("p", { style: { fontSize: '1.25rem' }, children: "Discover amazing products with custom theming" })] }) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Promotional Banners" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                gap: '1rem'
                            }, children: [
                                { title: 'Summer Sale', subtitle: 'Up to 50% off', color: '#3b82f6' },
                                { title: 'New Arrivals', subtitle: 'Latest products', color: '#10b981' },
                                { title: 'Free Shipping', subtitle: 'Orders over $100', color: '#f59e0b' }
                            ].map((banner, i) => (_jsxs("div", { style: {
                                    padding: '2rem',
                                    background: banner.color,
                                    color: 'white',
                                    borderRadius: '8px',
                                    textAlign: 'center'
                                }, children: [_jsx("h3", { children: banner.title }), _jsx("p", { children: banner.subtitle })] }, i))) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Shop by Category" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: '1rem',
                                marginTop: '1rem'
                            }, children: mockCategories.slice(0, 4).map(category => (_jsxs("div", { style: {
                                    padding: '1.5rem',
                                    background: '#f9fafb',
                                    borderRadius: '8px',
                                    textAlign: 'center',
                                    border: '1px solid #e5e7eb',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s'
                                }, children: [_jsx("div", { style: {
                                            width: '100%',
                                            height: '120px',
                                            background: '#e5e7eb',
                                            borderRadius: '8px',
                                            marginBottom: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }, children: "\uD83D\uDCE6" }), _jsx("h3", { style: { margin: '0 0 0.5rem 0' }, children: category.name }), _jsxs("p", { style: { color: '#6b7280', fontSize: '0.875rem', margin: 0 }, children: [category.productCount, " products"] })] }, category.id))) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Featured Products" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                                gap: '1.5rem',
                                marginTop: '1rem'
                            }, children: mockProducts.slice(0, 8).map(product => (_jsxs("div", { style: {
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    background: 'white',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    cursor: 'pointer'
                                }, children: [_jsxs("div", { style: {
                                            width: '100%',
                                            height: '200px',
                                            background: '#f3f4f6',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#9ca3af',
                                            position: 'relative'
                                        }, children: [product.badge && (_jsx("span", { style: {
                                                    position: 'absolute',
                                                    top: '0.5rem',
                                                    left: '0.5rem',
                                                    padding: '0.25rem 0.5rem',
                                                    background: '#ef4444',
                                                    color: 'white',
                                                    fontSize: '0.75rem',
                                                    borderRadius: '4px'
                                                }, children: product.badge })), "\uD83D\uDCF1"] }), _jsxs("div", { style: { padding: '1rem' }, children: [_jsx("p", { style: { fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.25rem 0' }, children: product.category }), _jsx("h4", { style: { fontSize: '1rem', margin: '0 0 0.5rem 0' }, children: product.name }), product.rating && (_jsxs("div", { style: { marginBottom: '0.75rem', fontSize: '0.875rem' }, children: ["\u2B50\u2B50\u2B50\u2B50\u2B50 (", product.reviews, " reviews)"] })), _jsxs("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, children: [_jsxs("div", { children: [_jsxs("span", { style: {
                                                                    fontSize: '1.25rem',
                                                                    fontWeight: 'bold',
                                                                    color: '#3b82f6'
                                                                }, children: ["$", product.price] }), product.originalPrice && (_jsxs("span", { style: {
                                                                    marginLeft: '0.5rem',
                                                                    fontSize: '1rem',
                                                                    color: '#9ca3af',
                                                                    textDecoration: 'line-through'
                                                                }, children: ["$", product.originalPrice] }))] }), _jsx("button", { style: {
                                                            padding: '0.5rem 1rem',
                                                            background: product.inStock ? '#3b82f6' : '#e5e7eb',
                                                            color: product.inStock ? 'white' : '#9ca3af',
                                                            border: 'none',
                                                            borderRadius: '4px',
                                                            fontSize: '0.875rem',
                                                            cursor: product.inStock ? 'pointer' : 'not-allowed'
                                                        }, children: product.inStock ? 'Add to Cart' : 'Out of Stock' })] })] })] }, product.id))) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Popular Products" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: '1rem',
                                marginTop: '1rem'
                            }, children: mockProducts.slice(8, 12).map(product => (_jsxs("div", { style: {
                                    padding: '1rem',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    textAlign: 'center'
                                }, children: [_jsx("div", { style: {
                                            width: '100%',
                                            height: '120px',
                                            background: '#f3f4f6',
                                            borderRadius: '4px',
                                            marginBottom: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }, children: "\uD83C\uDFB5" }), _jsx("h4", { style: { fontSize: '0.875rem', margin: '0 0 0.5rem 0' }, children: product.name }), _jsxs("p", { style: {
                                            color: '#3b82f6',
                                            fontWeight: 'bold',
                                            margin: 0
                                        }, children: ["$", product.price] })] }, product.id))) })] }), _jsxs("section", { style: { marginTop: '3rem', padding: '2rem', background: '#f0fdf4', borderRadius: '8px' }, children: [_jsx("h2", { style: { color: '#15803d' }, children: "Available Theme Components" }), _jsxs("p", { style: { color: '#166534' }, children: ["After copying components from ", _jsx("code", { children: "src/themes/default" }), ", you'll have access to:"] }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: '0.5rem',
                                marginTop: '1rem',
                                fontSize: '0.875rem'
                            }, children: [
                                'Header', 'Footer', 'HeroSection', 'BannersSection',
                                'FeaturedProducts', 'PopularProducts', 'TrendingProducts',
                                'CategorySlider', 'ProductCard', 'CartDesign', 'CheckoutDesign',
                                'BlogList', 'BlogDetail', 'VideoSection', 'UserDashboard'
                            ].map(component => (_jsxs("div", { style: {
                                    padding: '0.5rem',
                                    background: 'white',
                                    borderRadius: '4px',
                                    color: '#15803d'
                                }, children: ["\u2713 ", component] }, component))) })] })] }) }));
};
//# sourceMappingURL=HomePage.js.map