import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import mockProducts from '../mock-data/products.json';
export const CartPage = () => {
    const cartItems = mockProducts.slice(0, 3).map(product => ({
        ...product,
        quantity: Math.floor(Math.random() * 3) + 1
    }));
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const shipping = 10;
    const total = subtotal + tax + shipping;
    return (_jsx("div", { style: { padding: '2rem' }, children: _jsxs("div", { style: { maxWidth: '1200px', margin: '0 auto' }, children: [_jsx("h1", { style: { marginBottom: '2rem' }, children: "Shopping Cart" }), _jsxs("div", { style: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }, children: [_jsxs("div", { children: [_jsx("div", { style: {
                                        background: '#f9fafb',
                                        borderRadius: '8px',
                                        padding: '1.5rem'
                                    }, children: cartItems.length === 0 ? (_jsx("p", { children: "Your cart is empty" })) : (cartItems.map(item => (_jsxs("div", { style: {
                                            display: 'grid',
                                            gridTemplateColumns: '100px 1fr auto',
                                            gap: '1rem',
                                            padding: '1rem 0',
                                            borderBottom: '1px solid #e5e7eb'
                                        }, children: [_jsx("div", { style: {
                                                    width: '100px',
                                                    height: '100px',
                                                    background: '#e5e7eb',
                                                    borderRadius: '4px'
                                                } }), _jsxs("div", { children: [_jsx("h3", { style: { fontSize: '1.125rem', marginBottom: '0.25rem' }, children: item.name }), _jsxs("p", { style: { color: '#6b7280', fontSize: '0.875rem' }, children: [item.category, " \u2022 ", item.brand] }), _jsxs("div", { style: { marginTop: '1rem', display: 'flex', gap: '1rem' }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: '0.5rem' }, children: [_jsx("button", { style: {
                                                                            width: '30px',
                                                                            height: '30px',
                                                                            border: '1px solid #d1d5db',
                                                                            borderRadius: '4px',
                                                                            background: 'white'
                                                                        }, children: "-" }), _jsx("span", { style: { minWidth: '40px', textAlign: 'center' }, children: item.quantity }), _jsx("button", { style: {
                                                                            width: '30px',
                                                                            height: '30px',
                                                                            border: '1px solid #d1d5db',
                                                                            borderRadius: '4px',
                                                                            background: 'white'
                                                                        }, children: "+" })] }), _jsx("button", { style: { color: '#ef4444', fontSize: '0.875rem' }, children: "Remove" })] })] }), _jsxs("div", { style: { textAlign: 'right' }, children: [_jsxs("p", { style: {
                                                            fontSize: '1.25rem',
                                                            fontWeight: 'bold',
                                                            color: '#3b82f6'
                                                        }, children: ["$", (item.price * item.quantity).toFixed(2)] }), _jsxs("p", { style: { color: '#6b7280', fontSize: '0.875rem' }, children: ["$", item.price.toFixed(2), " each"] })] })] }, item.id)))) }), _jsxs("div", { style: {
                                        marginTop: '1rem',
                                        padding: '1rem',
                                        background: '#f9fafb',
                                        borderRadius: '8px'
                                    }, children: [_jsx("h3", { style: { marginBottom: '0.5rem' }, children: "Have a coupon?" }), _jsxs("div", { style: { display: 'flex', gap: '0.5rem' }, children: [_jsx("input", { type: "text", placeholder: "Enter coupon code", style: {
                                                        flex: 1,
                                                        padding: '0.5rem',
                                                        border: '1px solid #d1d5db',
                                                        borderRadius: '4px'
                                                    } }), _jsx("button", { style: {
                                                        padding: '0.5rem 1rem',
                                                        background: '#3b82f6',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '4px'
                                                    }, children: "Apply" })] })] })] }), _jsx("div", { children: _jsxs("div", { style: {
                                    background: '#f9fafb',
                                    borderRadius: '8px',
                                    padding: '1.5rem',
                                    position: 'sticky',
                                    top: '2rem'
                                }, children: [_jsx("h2", { style: { marginBottom: '1rem' }, children: "Order Summary" }), _jsxs("div", { style: { marginBottom: '1rem' }, children: [_jsxs("div", { style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    marginBottom: '0.5rem'
                                                }, children: [_jsx("span", { children: "Subtotal" }), _jsxs("span", { children: ["$", subtotal.toFixed(2)] })] }), _jsxs("div", { style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    marginBottom: '0.5rem'
                                                }, children: [_jsx("span", { children: "Shipping" }), _jsxs("span", { children: ["$", shipping.toFixed(2)] })] }), _jsxs("div", { style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    marginBottom: '0.5rem'
                                                }, children: [_jsx("span", { children: "Tax" }), _jsxs("span", { children: ["$", tax.toFixed(2)] })] })] }), _jsx("div", { style: {
                                            borderTop: '1px solid #d1d5db',
                                            paddingTop: '1rem',
                                            marginBottom: '1.5rem'
                                        }, children: _jsxs("div", { style: {
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                fontSize: '1.25rem',
                                                fontWeight: 'bold'
                                            }, children: [_jsx("span", { children: "Total" }), _jsxs("span", { style: { color: '#3b82f6' }, children: ["$", total.toFixed(2)] })] }) }), _jsx("button", { style: {
                                            width: '100%',
                                            padding: '1rem',
                                            background: '#3b82f6',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontSize: '1rem',
                                            fontWeight: 'bold',
                                            marginBottom: '0.5rem'
                                        }, children: "Proceed to Checkout" }), _jsx("button", { style: {
                                            width: '100%',
                                            padding: '1rem',
                                            background: 'white',
                                            color: '#3b82f6',
                                            border: '1px solid #3b82f6',
                                            borderRadius: '8px',
                                            fontSize: '1rem',
                                            fontWeight: 'bold'
                                        }, children: "Continue Shopping" }), _jsx("div", { style: {
                                            marginTop: '1.5rem',
                                            padding: '1rem',
                                            background: '#eff6ff',
                                            borderRadius: '4px',
                                            fontSize: '0.875rem',
                                            color: '#1e40af'
                                        }, children: "\uD83D\uDD12 Secure Checkout - SSL Encrypted" }), _jsxs("div", { style: { marginTop: '1rem' }, children: [_jsx("p", { style: { fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }, children: "We accept:" }), _jsx("div", { style: { display: 'flex', gap: '0.5rem' }, children: ['Visa', 'MasterCard', 'PayPal', 'Apple Pay'].map(method => (_jsx("div", { style: {
                                                        padding: '0.25rem 0.5rem',
                                                        background: 'white',
                                                        border: '1px solid #e5e7eb',
                                                        borderRadius: '4px',
                                                        fontSize: '0.75rem'
                                                    }, children: method }, method))) })] })] }) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "You May Also Like" }), _jsx("div", { style: {
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                gap: '1rem',
                                marginTop: '1rem'
                            }, children: mockProducts.slice(3, 7).map(product => (_jsxs("div", { style: {
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    padding: '1rem'
                                }, children: [_jsx("div", { style: {
                                            width: '100%',
                                            height: '150px',
                                            background: '#f3f4f6',
                                            borderRadius: '4px',
                                            marginBottom: '1rem'
                                        } }), _jsx("h4", { style: { fontSize: '0.875rem' }, children: product.name }), _jsxs("p", { style: {
                                            color: '#3b82f6',
                                            fontWeight: 'bold',
                                            marginTop: '0.5rem'
                                        }, children: ["$", product.price] })] }, product.id))) })] })] }) }));
};
//# sourceMappingURL=CartPage.js.map