import React from 'react';
import mockProducts from '../mock-data/products.json';
import mockCategories from '../mock-data/categories.json';

export const CategoryPage: React.FC = () => {
  const category = mockCategories[0]; // Electronics as example

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Category Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '3rem',
          borderRadius: '12px',
          marginBottom: '2rem'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            {category.name}
          </h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>
            {category.description}
          </p>
          <p style={{ marginTop: '1rem' }}>
            {category.productCount} Products Available
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
          {/* Sidebar Filters */}
          <aside>
            <div style={{
              background: '#f9fafb',
              padding: '1.5rem',
              borderRadius: '8px',
              position: 'sticky',
              top: '2rem'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>Filters</h3>
              
              {/* Subcategories */}
              {category.subcategories && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                    Subcategories
                  </h4>
                  {category.subcategories.map(sub => (
                    <label key={sub.id} style={{ display: 'block', marginBottom: '0.5rem' }}>
                      <input type="checkbox" style={{ marginRight: '0.5rem' }} />
                      {sub.name} ({sub.productCount})
                    </label>
                  ))}
                </div>
              )}

              {/* Price Range */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  Price Range
                </h4>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="number"
                    placeholder="Min"
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '4px'
                    }}
                  />
                </div>
              </div>

              {/* Brands */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  Brands
                </h4>
                {['AudioTech', 'TechFit', 'ViewCam', 'GamePro'].map(brand => (
                  <label key={brand} style={{ display: 'block', marginBottom: '0.5rem' }}>
                    <input type="checkbox" style={{ marginRight: '0.5rem' }} />
                    {brand}
                  </label>
                ))}
              </div>

              {/* Rating */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  Rating
                </h4>
                {[5, 4, 3, 2, 1].map(stars => (
                  <label key={stars} style={{ display: 'block', marginBottom: '0.5rem' }}>
                    <input type="checkbox" style={{ marginRight: '0.5rem' }} />
                    {'⭐'.repeat(stars)} & Up
                  </label>
                ))}
              </div>

              <button style={{
                width: '100%',
                padding: '0.75rem',
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold'
              }}>
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <main>
            {/* Sort and View Options */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <p style={{ color: '#6b7280' }}>
                Showing {mockProducts.length} products
              </p>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <select style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  background: 'white'
                }}>
                  <option>Sort by: Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Best Rating</option>
                </select>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    background: 'white'
                  }}>
                    Grid
                  </button>
                  <button style={{
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    background: 'white'
                  }}>
                    List
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '1.5rem'
            }}>
              {mockProducts.map(product => (
                <div key={product.id} style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'transform 0.2s',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    width: '100%',
                    height: '200px',
                    background: '#f3f4f6',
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
                  </div>
                  
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                      {product.category}
                    </p>
                    <h3 style={{ fontSize: '1rem', marginTop: '0.25rem' }}>
                      {product.name}
                    </h3>
                    
                    <div style={{ marginTop: '0.5rem' }}>
                      ⭐⭐⭐⭐⭐ ({product.reviews})
                    </div>
                    
                    <div style={{ marginTop: '0.75rem' }}>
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
                          color: '#9ca3af',
                          textDecoration: 'line-through'
                        }}>
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <button style={{
                      width: '100%',
                      marginTop: '1rem',
                      padding: '0.75rem',
                      background: product.inStock ? '#3b82f6' : '#e5e7eb',
                      color: product.inStock ? 'white' : '#9ca3af',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: 'bold',
                      cursor: product.inStock ? 'pointer' : 'not-allowed'
                    }}>
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.5rem',
              marginTop: '3rem'
            }}>
              <button style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                background: 'white'
              }}>
                Previous
              </button>
              {[1, 2, 3, 4, 5].map(page => (
                <button key={page} style={{
                  padding: '0.5rem 0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  background: page === 1 ? '#3b82f6' : 'white',
                  color: page === 1 ? 'white' : '#111827'
                }}>
                  {page}
                </button>
              ))}
              <button style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                background: 'white'
              }}>
                Next
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};