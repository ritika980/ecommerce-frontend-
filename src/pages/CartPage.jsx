import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CartPage({ cart, setCart }) {
  const navigate = useNavigate();
  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item =>
      item._id === productId
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) }
        : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item._id !== productId));
  };

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  if (cart.length === 0) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        zIndex: 1000
      }}>
        <div style={{ fontSize: '6rem', marginBottom: '1.5rem' }}>🛒</div>
        <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem', fontWeight: '700' }}>Your Cart is Empty</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', fontSize: '1.1rem' }}>Add some amazing products to get started!</p>
        <Link to="/products">
          <button className="btn btn-secondary btn-lg">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #f8f9ff 0%, #fff 100%)',
      padding: '2rem',
      overflowY: 'auto',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <button
            onClick={() => navigate(-1)}
            className="btn"
          >
            ← Back
          </button>
          <div>
            <h2 style={{
              fontSize: '2.5rem',
              color: '#2d3748',
              marginBottom: '0.5rem',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{fontSize: '2.5rem'}}>🛒</span>
              Shopping Cart
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#718096',
              fontWeight: '500'
            }}>
              {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <button className="btn btn-secondary">
              ✕ Close
            </button>
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 600px', minWidth: '0' }}>
            {cart.map(item => (
              <div key={item._id} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '2rem',
                background: 'white',
                marginBottom: '1.5rem',
                borderRadius: '20px',
                boxShadow: '0 4px 20px rgba(102, 126, 234, 0.12)',
                transition: 'all 0.3s',
                gap: '1.5rem'
              }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '120px',
                    height: '120px',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                />
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    color: '#2d3748',
                    marginBottom: '0.5rem',
                    fontWeight: '700'
                  }}>{item.name}</h3>
                  {item.category && (
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#667eea',
                      marginBottom: '0.75rem',
                      fontWeight: '600',
                      background: '#f0f2ff',
                      padding: '4px 12px',
                      borderRadius: '8px',
                      display: 'inline-block'
                    }}>
                      {item.category}
                    </p>
                  )}
                  <p style={{
                    fontSize: '1.75rem',
                    fontWeight: '800',
                    color: '#667eea',
                    marginTop: '0.5rem'
                  }}>
                    Rs{item.price.toFixed(2)}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    background: '#f8f9ff',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '16px'
                  }}>
                    <button
                      onClick={() => updateQuantity(item._id, -1)}
                      className="btn btn-sm"
                      style={{
                        width: '40px',
                        height: '40px',
                        padding: '0.5rem',
                        fontSize: '1.2rem'
                      }}
                    >
                      −
                    </button>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', minWidth: '40px', textAlign: 'center', color: '#2d3748' }}>
                      {item.quantity || 1}
                    </span>
                    <button
                      onClick={() => updateQuantity(item._id, 1)}
                      className="btn btn-sm"
                      style={{
                        width: '40px',
                        height: '40px',
                        padding: '0.5rem',
                        fontSize: '1.2rem'
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="btn btn-secondary"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ flex: '0 1 400px', minWidth: '320px' }}>
            <div style={{
              background: 'white',
              padding: '2.5rem',
              borderRadius: '24px',
              boxShadow: '0 8px 30px rgba(102, 126, 234, 0.15)',
              position: 'sticky',
              top: '2rem'
            }}>
              <h3 style={{
                fontSize: '2rem',
                marginBottom: '2rem',
                color: '#2d3748',
                fontWeight: '800'
              }}>
                📋 Order Summary
              </h3>

              <div style={{
                background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%)',
                padding: '1.5rem',
                borderRadius: '16px',
                marginBottom: '2rem'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                  fontSize: '1.1rem'
                }}>
                  <span style={{ color: '#4a5568' }}>Subtotal</span>
                  <span style={{ fontWeight: '700', color: '#2d3748' }}>Rs{total.toFixed(2)}</span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.1rem'
                }}>
                  <span style={{ color: '#4a5568' }}>Shipping</span>
                  <span style={{
                    color: '#27ae60',
                    fontWeight: '800',
                    background: '#e8f8f0',
                    padding: '6px 16px',
                    borderRadius: '10px'
                  }}>FREE 🎉</span>
                </div>
              </div>

              <div style={{
                borderTop: '3px solid #e6e9ff',
                paddingTop: '1.5rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '2rem',
                  fontWeight: '900',
                  marginBottom: '2rem'
                }}>
                  <span style={{ color: '#2d3748' }}>Total</span>
                  <span style={{ color: '#667eea' }}>Rs{total.toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" style={{ textDecoration: 'none' }}>
                <button className="btn btn-block btn-lg" style={{
                  textTransform: 'uppercase',
                  fontSize: '1.25rem'
                }}>
                  🔒 Secure Checkout
                </button>
              </Link>

              <Link to="/products" style={{ textDecoration: 'none' }}>
                <button className="btn btn-secondary btn-block" style={{
                  marginTop: '1rem'
                }}>
                  ← Continue Shopping
                </button>
              </Link>

              <div style={{
                marginTop: '2rem',
                padding: '1.25rem',
                background: '#f0fdf4',
                borderRadius: '14px',
                border: '2px solid #86efac',
                textAlign: 'center'
              }}>
                <p style={{
                  color: '#166534',
                  fontSize: '1rem',
                  fontWeight: '700',
                  margin: 0,
                  lineHeight: '1.8'
                }}>
                  ✓ Secure Payment<br/>
                  ✓ Free Returns<br/>
                  ✓ 24/7 Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
