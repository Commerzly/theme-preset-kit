import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import mockProducts from '../mock-data/products.json';
import mockCategories from '../mock-data/categories.json';
export const CategoryPage = () => {
    const category = mockCategories[0]; // Electronics as example
    return (_jsx("div", { style: { padding: '2rem' }, children: _jsxs("div", { style: { maxWidth: '1400px', margin: '0 auto' }, children: [_jsxs("div", { style: {
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        padding: '3rem',
                        borderRadius: '12px',
                        marginBottom: '2rem'
                    }, children: [_jsx("h1", { style: { fontSize: '2.5rem', marginBottom: '1rem' }, children: category.name }), _jsx("p", { style: { fontSize: '1.125rem', opacity: 0.9 }, children: category.description }), _jsxs("p", { style: { marginTop: '1rem' }, children: [category.productCount, " Products Available"] })] }), _jsxs("div", { style: { display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }, children: [_jsx("aside", { children: _jsxs("div", { style: {
                                    background: '#f9fafb',
                                    padding: '1.5rem',
                                    borderRadius: '8px',
                                    position: 'sticky',
                                    top: '2rem'
                                }, children: [_jsx("h3", { style: { marginBottom: '1rem' }, children: "Filters" }), category.subcategories && (_jsxs("div", { style: { marginBottom: '1.5rem' }, children: [_jsx("h4", { style: { fontSize: '0.875rem', marginBottom: '0.5rem' }, children: "Subcategories" }), category.subcategories.map(sub => (_jsxs("label", { style: { display: 'block', marginBottom: '0.5rem' }, children: [_jsx("input", { type: "checkbox", style: { marginRight: '0.5rem' } }), sub.name, " (", sub.productCount, ")"] }, sub.id)))] })), _jsxs("div", { style: { marginBottom: '1.5rem' }, children: [_jsx("h4", { style: { fontSize: '0.875rem', marginBottom: '0.5rem' }, children: "Price Range" }), _jsxs("div", { style: { display: 'flex', gap: '0.5rem' }, children: [_jsx("input", { type: "number", placeholder: "Min", style: {
                                                            flex: 1,
                                                            padding: '0.5rem',
                                                            border: '1px solid #d1d5db',
                                                            borderRadius: '4px'
                                                        } }), _jsx("input", { type: "number", placeholder: "Max", style: {
                                                            flex: 1,
                                                            padding: '0.5rem',
                                                            border: '1px solid #d1d5db',
                                                            borderRadius: '4px'
                                                        } })] })] }), _jsxs("div", { style: { marginBottom: '1.5rem' }, children: [_jsx("h4", { style: { fontSize: '0.875rem', marginBottom: '0.5rem' }, children: "Brands" }), ['AudioTech', 'TechFit', 'ViewCam', 'GamePro'].map(brand => (_jsxs("label", { style: { display: 'block', marginBottom: '0.5rem' }, children: [_jsx("input", { type: "checkbox", style: { marginRight: '0.5rem' } }), brand] }, brand)))] }), _jsxs("div", { style: { marginBottom: '1.5rem' }, children: [_jsx("h4", { style: { fontSize: '0.875rem', marginBottom: '0.5rem' }, children: "Rating" }), [5, 4, 3, 2, 1].map(stars => (_jsxs("label", { style: { display: 'block', marginBottom: '0.5rem' }, children: [_jsx("input", { type: "checkbox", style: { marginRight: '0.5rem' } }), '⭐'.repeat(stars), " & Up"] }, stars)))] }), _jsx("button", { style: {
                                            width: '100%',
                                            padding: '0.75rem',
                                            background: '#3b82f6',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '6px',
                                            fontWeight: 'bold'
                                        }, children: "Apply Filters" })] }) }), _jsxs("main", { children: [_jsxs("div", { style: {
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '1.5rem'
                                    }, children: [_jsxs("p", { style: { color: '#6b7280' }, children: ["Showing ", mockProducts.length, " products"] }), _jsxs("div", { style: { display: 'flex', gap: '1rem' }, children: [_jsxs("select", { style: {
                                                        padding: '0.5rem 1rem',
                                                        border: '1px solid #d1d5db',
                                                        borderRadius: '4px',
                                                        background: 'white'
                                                    }, children: [_jsx("option", { children: "Sort by: Featured" }), _jsx("option", { children: "Price: Low to High" }), _jsx("option", { children: "Price: High to Low" }), _jsx("option", { children: "Newest First" }), _jsx("option", { children: "Best Rating" })] }), _jsxs("div", { style: { display: 'flex', gap: '0.5rem' }, children: [_jsx("button", { style: {
                                                                padding: '0.5rem',
                                                                border: '1px solid #d1d5db',
                                                                borderRadius: '4px',
                                                                background: 'white'
                                                            }, children: "Grid" }), _jsx("button", { style: {
                                                                padding: '0.5rem',
                                                                border: '1px solid #d1d5db',
                                                                borderRadius: '4px',
                                                                background: 'white'
                                                            }, children: "List" })] })] })] }), _jsx("div", { style: {
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                                        gap: '1.5rem'
                                    }, children: mockProducts.map(product => (_jsxs("div", { style: {
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            transition: 'transform 0.2s',
                                            cursor: 'pointer'
                                        }, children: [_jsx("div", { style: {
                                                    width: '100%',
                                                    height: '200px',
                                                    background: '#f3f4f6',
                                                    position: 'relative'
                                                }, children: product.badge && (_jsx("span", { style: {
                                                        position: 'absolute',
                                                        top: '0.5rem',
                                                        left: '0.5rem',
                                                        padding: '0.25rem 0.5rem',
                                                        background: '#ef4444',
                                                        color: 'white',
                                                        fontSize: '0.75rem',
                                                        borderRadius: '4px'
                                                    }, children: product.badge })) }), _jsxs("div", { style: { padding: '1rem' }, children: [_jsx("p", { style: { fontSize: '0.75rem', color: '#6b7280' }, children: product.category }), _jsx("h3", { style: { fontSize: '1rem', marginTop: '0.25rem' }, children: product.name }), _jsxs("div", { style: { marginTop: '0.5rem' }, children: ["\u2B50\u2B50\u2B50\u2B50\u2B50 (", product.reviews, ")"] }), _jsxs("div", { style: { marginTop: '0.75rem' }, children: [_jsxs("span", { style: {
                                                                    fontSize: '1.25rem',
                                                                    fontWeight: 'bold',
                                                                    color: '#3b82f6'
                                                                }, children: ["$", product.price] }), product.originalPrice && (_jsxs("span", { style: {
                                                                    marginLeft: '0.5rem',
                                                                    color: '#9ca3af',
                                                                    textDecoration: 'line-through'
                                                                }, children: ["$", product.originalPrice] }))] }), _jsx("button", { style: {
                                                            width: '100%',
                                                            marginTop: '1rem',
                                                            padding: '0.75rem',
                                                            background: product.inStock ? '#3b82f6' : '#e5e7eb',
                                                            color: product.inStock ? 'white' : '#9ca3af',
                                                            border: 'none',
                                                            borderRadius: '6px',
                                                            fontWeight: 'bold',
                                                            cursor: product.inStock ? 'pointer' : 'not-allowed'
                                                        }, children: product.inStock ? 'Add to Cart' : 'Out of Stock' })] })] }, product.id))) }), _jsxs("div", { style: {
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        marginTop: '3rem'
                                    }, children: [_jsx("button", { style: {
                                                padding: '0.5rem 1rem',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '4px',
                                                background: 'white'
                                            }, children: "Previous" }), [1, 2, 3, 4, 5].map(page => (_jsx("button", { style: {
                                                padding: '0.5rem 0.75rem',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '4px',
                                                background: page === 1 ? '#3b82f6' : 'white',
                                                color: page === 1 ? 'white' : '#111827'
                                            }, children: page }, page))), _jsx("button", { style: {
                                                padding: '0.5rem 1rem',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '4px',
                                                background: 'white'
                                            }, children: "Next" })] })] })] })] }) }));
};
//# sourceMappingURL=CategoryPage.js.map