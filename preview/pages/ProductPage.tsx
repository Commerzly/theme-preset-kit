import React from 'react';
import mockProducts from '../mock-data/products.json';

// After copying components from default theme, import them here

export const ProductPage: React.FC = () => {
  const product = mockProducts[0]; // Use first product as example

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: '2rem' }}>
          <span style={{ color: '#6b7280' }}>
            Home / {product.category} / {product.name}
          </span>
        </div>

        {/* Product Details */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Product Images */}
          <div>
            <div style={{
              width: '100%',
              paddingTop: '100%',
              background: '#f3f4f6',
              borderRadius: '8px',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: '#9ca3af'
              }}>
                Product Image
              </div>
            </div>
            
            {/* Thumbnail Gallery */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem',
              marginTop: '1rem'
            }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  paddingTop: '100%',
                  background: '#e5e7eb',
                  borderRadius: '4px',
                  position: 'relative'
                }}></div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              {product.name}
            </h1>
            
            <div style={{ marginBottom: '1rem' }}>
              {/* Rating component would go here */}
              <span>⭐⭐⭐⭐⭐ ({product.reviews} reviews)</span>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <span style={{ 
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#3b82f6'
              }}>
                ${product.price}
              </span>
              {product.originalPrice && (
                <span style={{
                  marginLeft: '1rem',
                  fontSize: '1.25rem',
                  color: '#9ca3af',
                  textDecoration: 'line-through'
                }}>
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p style={{ 
              lineHeight: '1.75',
              color: '#4b5563',
              marginBottom: '2rem'
            }}>
              {product.description}
            </p>

            {/* Product Options */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                <strong>Color:</strong>
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['Black', 'White', 'Blue'].map(color => (
                  <button key={color} style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    background: 'white'
                  }}>
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                <strong>Quantity:</strong>
              </label>
              <input
                type="number"
                defaultValue="1"
                min="1"
                style={{
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  width: '80px'
                }}
              />
            </div>

            {/* Add to Cart */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{
                flex: 1,
                padding: '1rem',
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}>
                Add to Cart
              </button>
              <button style={{
                padding: '1rem',
                background: 'white',
                border: '1px solid #d1d5db',
                borderRadius: '8px'
              }}>
                ❤️
              </button>
            </div>

            {/* Product Features */}
            {product.features && (
              <div style={{ marginTop: '2rem' }}>
                <h3>Key Features:</h3>
                <ul>
                  {product.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Product Tabs */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '2rem' }}>
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '1rem' }}>
            <button style={{ fontWeight: 'bold' }}>Description</button>
            <button>Specifications</button>
            <button>Reviews</button>
          </div>
          
          <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '8px' }}>
            <p>Product description and details would appear here.</p>
          </div>
        </div>

        {/* Related Products */}
        <section style={{ marginTop: '3rem' }}>
          <h2>Related Products</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            {mockProducts.slice(1, 5).map(p => (
              <div key={p.id} style={{
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '1rem'
              }}>
                <div style={{
                  width: '100%',
                  height: '150px',
                  background: '#f3f4f6',
                  borderRadius: '4px',
                  marginBottom: '1rem'
                }}></div>
                <h4>{p.name}</h4>
                <p style={{ color: '#3b82f6', fontWeight: 'bold' }}>
                  ${p.price}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};