import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
// After copying components from default theme, import them here:
// import { Button, Card, Badge, Rating, Input, Select } from '@theme/components';
export const ComponentsPage = () => {
    const { section } = useParams();
    return (_jsxs("div", { style: { padding: '2rem' }, children: [_jsx("h1", { children: "Component Library" }), _jsxs("div", { style: {
                    padding: '1.5rem',
                    background: '#fef3c7',
                    border: '1px solid #fbbf24',
                    borderRadius: '8px',
                    marginTop: '1rem',
                    marginBottom: '2rem'
                }, children: [_jsx("h3", { style: { marginTop: 0, color: '#92400e' }, children: "\u26A0\uFE0F Setup Required" }), _jsx("p", { style: { marginBottom: '1rem', color: '#78350f' }, children: "Before you can preview components, you must copy them from the default theme:" }), _jsx("code", { style: {
                            display: 'block',
                            padding: '1rem',
                            background: 'white',
                            borderRadius: '4px',
                            fontSize: '0.875rem'
                        }, children: "cp -r ../main-app/src/themes/default/* ./src/themes/custom/" })] }), !section && (_jsxs(_Fragment, { children: [_jsxs("section", { style: { marginTop: '2rem' }, children: [_jsx("h2", { children: "Available Components" }), _jsx("p", { children: "After copying from default theme, you'll have access to:" }), _jsx("div", { style: {
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                    gap: '1rem',
                                    marginTop: '1rem'
                                }, children: [
                                    'Button', 'Card', 'Header', 'Footer', 'Navigation',
                                    'ProductCard', 'CategoryCard', 'SearchBar', 'Cart',
                                    'Banner', 'Slider', 'Modal', 'Toast', 'Badge',
                                    'Rating', 'Input', 'Select', 'Checkbox', 'Toggle',
                                    'Tabs', 'Accordion', 'Breadcrumb', 'Pagination'
                                ].map(component => (_jsx("div", { style: {
                                        padding: '1rem',
                                        background: '#f9fafb',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '8px'
                                    }, children: _jsx("strong", { children: component }) }, component))) })] }), _jsxs("section", { style: { marginTop: '3rem' }, children: [_jsx("h2", { children: "Component Examples" }), _jsxs("div", { style: { marginTop: '2rem' }, children: [_jsx("h3", { children: "Buttons" }), _jsx("div", { style: { display: 'flex', gap: '1rem', flexWrap: 'wrap' }, children: _jsx("button", { style: { padding: '0.5rem 1rem' }, children: "Sample Button" }) })] }), _jsxs("div", { style: { marginTop: '2rem' }, children: [_jsx("h3", { children: "Badges" }), _jsx("div", { style: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }, children: _jsx("span", { style: {
                                                padding: '0.25rem 0.5rem',
                                                background: '#3b82f6',
                                                color: 'white',
                                                borderRadius: '4px',
                                                fontSize: '0.875rem'
                                            }, children: "Sample Badge" }) })] }), _jsxs("div", { style: { marginTop: '2rem' }, children: [_jsx("h3", { children: "Form Elements" }), _jsx("input", { type: "text", placeholder: "Sample input", style: {
                                            padding: '0.5rem',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '4px'
                                        } })] })] })] })), section === 'buttons' && (_jsxs("section", { children: [_jsx("h2", { children: "Button Components" }), _jsx("p", { children: "Button variations will appear here after copying components from default theme." })] })), section === 'forms' && (_jsxs("section", { children: [_jsx("h2", { children: "Form Components" }), _jsx("p", { children: "Form elements will appear here after copying components from default theme." })] })), section === 'cards' && (_jsxs("section", { children: [_jsx("h2", { children: "Card Components" }), _jsx("p", { children: "Card variations will appear here after copying components from default theme." })] })), section === 'navigation' && (_jsxs("section", { children: [_jsx("h2", { children: "Navigation Components" }), _jsx("p", { children: "Navigation elements will appear here after copying components from default theme." })] }))] }));
};
//# sourceMappingURL=ComponentsPage.js.map