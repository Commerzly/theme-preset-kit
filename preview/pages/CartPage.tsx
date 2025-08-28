import React from 'react';
import mockProducts from '../mock-data/products.json';

export const CartPage: React.FC = () => {
  const cartItems = mockProducts.slice(0, 3).map(product => ({
    ...product,
    quantity: Math.floor(Math.random() * 3) + 1
  }));

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shipping = 10;
  const total = subtotal + tax + shipping;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Cart Items */}
          <div>
            <div style={{
              background: '#f9fafb',
              borderRadius: '8px',
              padding: '1.5rem'
            }}>
              {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} style={{
                    display: 'grid',
                    gridTemplateColumns: '100px 1fr auto',
                    gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: '1px solid #e5e7eb'
                  }}>
                    {/* Product Image */}
                    <div style={{
                      width: '100px',
                      height: '100px',
                      background: '#e5e7eb',
                      borderRadius: '4px'
                    }}></div>

                    {/* Product Details */}
                    <div>
                      <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>
                        {item.name}
                      </h3>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        {item.category} • {item.brand}
                      </p>
                      
                      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            background: 'white'
                          }}>
                            -
                          </button>
                          <span style={{ minWidth: '40px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button style={{
                            width: '30px',
                            height: '30px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            background: 'white'
                          }}>
                            +
                          </button>
                        </div>
                        
                        <button style={{ color: '#ef4444', fontSize: '0.875rem' }}>
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{ textAlign: 'right' }}>
                      <p style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: '#3b82f6'
                      }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Coupon Code */}
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              background: '#f9fafb',
              borderRadius: '8px'
            }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Have a coupon?</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px'
                  }}
                />
                <button style={{
                  padding: '0.5rem 1rem',
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px'
                }}>
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div style={{
              background: '#f9fafb',
              borderRadius: '8px',
              padding: '1.5rem',
              position: 'sticky',
              top: '2rem'
            }}>
              <h2 style={{ marginBottom: '1rem' }}>Order Summary</h2>
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              
              <div style={{
                borderTop: '1px solid #d1d5db',
                paddingTop: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.25rem',
                  fontWeight: 'bold'
                }}>
                  <span>Total</span>
                  <span style={{ color: '#3b82f6' }}>
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button style={{
                width: '100%',
                padding: '1rem',
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold',
                marginBottom: '0.5rem'
              }}>
                Proceed to Checkout
              </button>
              
              <button style={{
                width: '100%',
                padding: '1rem',
                background: 'white',
                color: '#3b82f6',
                border: '1px solid #3b82f6',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}>
                Continue Shopping
              </button>

              {/* Secure Checkout */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: '#eff6ff',
                borderRadius: '4px',
                fontSize: '0.875rem',
                color: '#1e40af'
              }}>
                🔒 Secure Checkout - SSL Encrypted
              </div>

              {/* Payment Methods */}
              <div style={{ marginTop: '1rem' }}>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  We accept:
                </p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['Visa', 'MasterCard', 'PayPal', 'Apple Pay'].map(method => (
                    <div key={method} style={{
                      padding: '0.25rem 0.5rem',
                      background: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '4px',
                      fontSize: '0.75rem'
                    }}>
                      {method}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Viewed */}
        <section style={{ marginTop: '3rem' }}>
          <h2>You May Also Like</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            {mockProducts.slice(3, 7).map(product => (
              <div key={product.id} style={{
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
                <h4 style={{ fontSize: '0.875rem' }}>{product.name}</h4>
                <p style={{
                  color: '#3b82f6',
                  fontWeight: 'bold',
                  marginTop: '0.5rem'
                }}>
                  ${product.price}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};