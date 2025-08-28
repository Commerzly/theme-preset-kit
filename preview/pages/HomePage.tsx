import React from 'react';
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

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      {/* <Header /> - Uncomment after copying components */}
      
      <div style={{ padding: '2rem' }}>
        <h1>Home Page Preview</h1>
        
        <section style={{ marginTop: '2rem' }}>
          <p style={{ 
            padding: '2rem', 
            background: '#fef3c7', 
            borderRadius: '8px',
            border: '2px dashed #fbbf24',
            color: '#78350f'
          }}>
            ⚠️ <strong>Setup Required:</strong> Copy all components from <code>src/themes/default</code> to <code>src/themes/custom</code> to see the actual theme components.
            <br/><br/>
            <code>cp -r ../store-fronted/src/themes/default/* ./src/themes/custom/</code>
          </p>
        </section>

        {/* Hero Section */}
        <section style={{ marginTop: '2rem' }}>
          <h2>Hero Section</h2>
          {/* <HeroSection /> - Uncomment after copying components */}
          <div style={{ 
            height: '400px', 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <div style={{ textAlign: 'center' }}>
              <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to Your Store</h1>
              <p style={{ fontSize: '1.25rem' }}>Discover amazing products with custom theming</p>
            </div>
          </div>
        </section>

        {/* Banners Section */}
        <section style={{ marginTop: '3rem' }}>
          <h2>Promotional Banners</h2>
          {/* <BannersSection /> - Uncomment after copying components */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1rem'
          }}>
            {[
              { title: 'Summer Sale', subtitle: 'Up to 50% off', color: '#3b82f6' },
              { title: 'New Arrivals', subtitle: 'Latest products', color: '#10b981' },
              { title: 'Free Shipping', subtitle: 'Orders over $100', color: '#f59e0b' }
            ].map((banner, i) => (
              <div key={i} style={{
                padding: '2rem',
                background: banner.color,
                color: 'white',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <h3>{banner.title}</h3>
                <p>{banner.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Category Slider */}
        <section style={{ marginTop: '3rem' }}>
          <h2>Shop by Category</h2>
          {/* <CategorySlider categories={mockCategories} /> - Uncomment after copying */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            {mockCategories.slice(0, 4).map(category => (
              <div key={category.id} style={{
                padding: '1.5rem',
                background: '#f9fafb',
                borderRadius: '8px',
                textAlign: 'center',
                border: '1px solid #e5e7eb',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}>
                <div style={{
                  width: '100%',
                  height: '120px',
                  background: '#e5e7eb',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  📦
                </div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{category.name}</h3>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', margin: 0 }}>
                  {category.productCount} products
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section style={{ marginTop: '3rem' }}>
          <h2>Featured Products</h2>
          {/* <FeaturedProducts products={mockProducts.slice(0, 8)} /> - Uncomment after copying */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginTop: '1rem'
          }}>
            {mockProducts.slice(0, 8).map(product => (
              <div key={product.id} style={{
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                overflow: 'hidden',
                background: 'white',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '100%',
                  height: '200px',
                  background: '#f3f4f6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9ca3af',
                  position: 'relative'
                }}>
                  {product.badge && (
                    <span style={{
                      position: 'absolute',
                      top: '0.5rem',
                      left: '0.5rem',
                      padding: '0.25rem 0.5rem',
                      background: '#ef4444',
                      color: 'white',
                      fontSize: '0.75rem',
                      borderRadius: '4px'
                    }}>
                      {product.badge}
                    </span>
                  )}
                  📱
                </div>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0 0 0.25rem 0' }}>
                    {product.category}
                  </p>
                  <h4 style={{ fontSize: '1rem', margin: '0 0 0.5rem 0' }}>{product.name}</h4>
                  
                  {product.rating && (
                    <div style={{ marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                      ⭐⭐⭐⭐⭐ ({product.reviews} reviews)
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: '#3b82f6'
                      }}>
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span style={{
                          marginLeft: '0.5rem',
                          fontSize: '1rem',
                          color: '#9ca3af',
                          textDecoration: 'line-through'
                        }}>
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <button style={{
                      padding: '0.5rem 1rem',
                      background: product.inStock ? '#3b82f6' : '#e5e7eb',
                      color: product.inStock ? 'white' : '#9ca3af',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '0.875rem',
                      cursor: product.inStock ? 'pointer' : 'not-allowed'
                    }}>
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Products */}
        <section style={{ marginTop: '3rem' }}>
          <h2>Popular Products</h2>
          {/* <PopularProducts products={mockProducts.slice(8, 12)} /> - Uncomment after copying */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            {mockProducts.slice(8, 12).map(product => (
              <div key={product.id} style={{
                padding: '1rem',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '100%',
                  height: '120px',
                  background: '#f3f4f6',
                  borderRadius: '4px',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  🎵
                </div>
                <h4 style={{ fontSize: '0.875rem', margin: '0 0 0.5rem 0' }}>{product.name}</h4>
                <p style={{
                  color: '#3b82f6',
                  fontWeight: 'bold',
                  margin: 0
                }}>
                  ${product.price}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Available Components Info */}
        <section style={{ marginTop: '3rem', padding: '2rem', background: '#f0fdf4', borderRadius: '8px' }}>
          <h2 style={{ color: '#15803d' }}>Available Theme Components</h2>
          <p style={{ color: '#166534' }}>
            After copying components from <code>src/themes/default</code>, you'll have access to:
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0.5rem',
            marginTop: '1rem',
            fontSize: '0.875rem'
          }}>
            {[
              'Header', 'Footer', 'HeroSection', 'BannersSection',
              'FeaturedProducts', 'PopularProducts', 'TrendingProducts',
              'CategorySlider', 'ProductCard', 'CartDesign', 'CheckoutDesign',
              'BlogList', 'BlogDetail', 'VideoSection', 'UserDashboard'
            ].map(component => (
              <div key={component} style={{
                padding: '0.5rem',
                background: 'white',
                borderRadius: '4px',
                color: '#15803d'
              }}>
                ✓ {component}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* <Footer /> - Uncomment after copying components */}
    </div>
  );
};