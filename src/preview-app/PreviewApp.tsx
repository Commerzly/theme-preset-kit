import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './PreviewApp.scss';

// Import preview pages
import { HomePage } from '../../preview/pages/HomePage';
import { ProductPage } from '../../preview/pages/ProductPage';
import { CategoryPage } from '../../preview/pages/CategoryPage';
import { CartPage } from '../../preview/pages/CartPage';
import { ComponentsPage } from '../../preview/pages/ComponentsPage';

export const PreviewApp: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  return (
    <div className="preview-app">
      <div className="preview-header">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <h1>Theme Preview</h1>
        <div className="preview-controls">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? '🌙' : '☀️'} {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
        </div>
      </div>

      <div className="preview-body">
        <nav className={`preview-sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
          <div className="nav-section">
            <h3>Pages</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Product</Link></li>
              <li><Link to="/category">Category</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>
          <div className="nav-section">
            <h3>Components</h3>
            <ul>
              <li><Link to="/components">All Components</Link></li>
              <li><Link to="/components/buttons">Buttons</Link></li>
              <li><Link to="/components/forms">Forms</Link></li>
              <li><Link to="/components/cards">Cards</Link></li>
              <li><Link to="/components/navigation">Navigation</Link></li>
            </ul>
          </div>
          <div className="nav-section">
            <h3>Resources</h3>
            <ul>
              <li><a href="/api/theme-config" target="_blank">Theme Config</a></li>
              <li><a href="/api/products" target="_blank">Products API</a></li>
              <li><a href="/api/categories" target="_blank">Categories API</a></li>
            </ul>
          </div>
        </nav>

        <main className="preview-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/category" element={<CategoryPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/components/:section" element={<ComponentsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};