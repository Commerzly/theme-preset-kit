import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import mockProducts from '../mock-data/products.json';
// After copying components from default theme, import them here
export const ProductPage = () => {
    const product = mockProducts[0]; // Use first product as example
    return (_jsx("div", { style: { padding: '2rem' }, children: _jsxs("div", { style: { maxWidth: '1200px', margin: '0 auto' }, children: [_jsx("div", { style: { marginBottom: '2rem' }, children: _jsxs("span", { style: { color: '#6b7280' }, children: ["Home / ", product.category, " / ", product.name] }) }), _jsxs("div", { style: {
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '3rem',
                        marginBottom: '3rem'
                    }, children: [_jsxs("div", { children: [_jsx("div", { style: {
                                        width: '100%',
                                        paddingTop: '100%',
                                        background: '#f3f4f6',
                                        borderRadius: '8px',
                                        position: 'relative'
                                    }, children: _jsx("div", { style: {
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            color: '#9ca3af'
                                        }, children: "Product Image" }) }), _jsx("div", { style: {
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(4, 1fr)',
                                        gap: '1rem',
                                        marginTop: '1rem'
                                    }, children: [1, 2, 3, 4].map(i => (_jsx("div", { style: {
                                            paddingTop: '100%',
                                            background: '#e5e7eb',
                                            borderRadius: '4px',
                                            position: 'relative'
                                        } }, i))) })] }), _jsxs("div", { children: [_jsx("h1", { style: { fontSize: '2rem', marginBottom: '1rem' }, children: product.name }), _jsx("div", { style: { marginBottom: '1rem' }, children: _jsxs("span", { children: ["\u2B50\u2B50\u2B50\u2B50\u2B50 (", product.reviews, " reviews)"] }) }), _jsxs("div", { style: { marginBottom: '2rem' }, children: [_jsxs("span", { style: {
                                                fontSize: '2rem',
                                                fontWeight: 'bold',
                                                color: '#3b82f6'
                                            }, children: ["$", product.price] }), product.originalPrice && (_jsxs("span", { style: {
                                                marginLeft: '1rem',
                                                fontSize: '1.25rem',
                                                color: '#9ca3af',
                                                textDecoration: 'line-through'
                                            }, children: ["$", product.originalPrice] }))] }), _jsx("p", { style: {
                                        lineHeight: '1.75',
                                        color: '#4b5563',
                                        marginBottom: '2rem'
                                    }, children: product.description }), _jsxs("div", { style: { marginBottom: '2rem' }, children: [_jsx("label", { style: { display: 'block', marginBottom: '0.5rem' }, children: _jsx("strong", { children: "Color:" }) }), _jsx("div", { style: { display: 'flex', gap: '0.5rem' }, children: ['Black', 'White', 'Blue'].map(color => (_jsx("button", { style: {
                                                    padding: '0.5rem 1rem',
                                                    border: '1px solid #d1d5db',
                                                    borderRadius: '4px',
                                                    background: 'white'
                                                }, children: color }, color))) })] }), _jsxs("div", { style: { marginBottom: '2rem' }, children: [_jsx("label", { style: { display: 'block', marginBottom: '0.5rem' }, children: _jsx("strong", { children: "Quantity:" }) }), _jsx("input", { type: "number", defaultValue: "1", min: "1", style: {
                                                padding: '0.5rem',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '4px',
                                                width: '80px'
                                            } })] }), _jsxs("div", { style: { display: 'flex', gap: '1rem' }, children: [_jsx("button", { style: {
                                                flex: 1,
                                                padding: '1rem',
                                                background: '#3b82f6',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '8px',
                                                fontSize: '1rem',
                                                fontWeight: 'bold'
                                            }, children: "Add to Cart" }), _jsx("button", { style: {
                                                padding: '1rem',
                                                background: 'white',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '8px'
                                            }, children: "\u2764\uFE0F" })] }), product.features && (_jsxs("div", { style: { marginTop: '2rem' }, children: [_jsx("h3", { children: "Key Features:" }), _jsx("ul", { children: product.features.map((feature, i) => (_jsx("li", { children: feature }, i))) })] }))] })] }), _jsxs("div", { style: { borderTop: '1px solid #e5e7eb', paddingTop: '2rem' }, children: [_jsxs("div", { style: { display: 'flex', gap: '2rem', marginBottom: '1rem' }, children: [_jsx("button", { style: { fontWeight: 'bold' }, children: "Description" }), _jsx("button", { children: "Specifications" }), _jsx("button", { children: "Reviews" })] }), _jsx("div", { style: { padding: '1rem', background: '#f9fafb', borderRadius: '8px' }, children: _jsx("p", { children: "Product description and details would appear here." }) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Related Products" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: '1rem',
                                marginTop: '1rem'
                            }, children: mockProducts.slice(1, 5).map(p => (_jsxs("div", { style: {
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    padding: '1rem'
                                }, children: [_jsx("div", { style: {
                                            width: '100%',
                                            height: '150px',
                                            background: '#f3f4f6',
                                            borderRadius: '4px',
                                            marginBottom: '1rem'
                                        } }), _jsx("h4", { children: p.name }), _jsxs("p", { style: { color: '#3b82f6', fontWeight: 'bold' }, children: ["$", p.price] })] }, p.id))) })] })] }) }));
};
//# sourceMappingURL=ProductPage.js.map