import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(`${API_BASE}/api/products`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProducts(data); // Show all products
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;
  if (error) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Error: {error}</div>;

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Full-Screen Hero Header - Responsive */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(35vh, 48vh, 65vh)',
        minHeight: '320px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        padding: '0.75rem 0.75rem',
        overflow: 'hidden',
        marginTop: '0',
        paddingTop: 'clamp(0.5rem, 1rem, 0.8rem)'
      }}>
        {/* Animated Background Shapes */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          filter: 'blur(80px)',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          filter: 'blur(100px)',
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          filter: 'blur(60px)'
        }}></div>

        {/* Header Content */}
        <div style={{ 
          position: 'relative',
          zIndex: 10,
          maxWidth: '1200px',
          width: '100%'
        }}>
          {/* Icon */}
          <div style={{
            fontSize: 'clamp(2.4rem, 6.5vw, 4.5rem)',
            marginBottom: 'clamp(0.4rem, 1.1vw, 0.8rem)',
            animation: 'bounce 2s ease-in-out infinite'
          }}>
            🛍️
          </div>

          {/* Main Heading */}
          <h1 style={{
            fontSize: 'clamp(1.6rem, 4.6vw, 3rem)',
            marginBottom: 'clamp(0.4rem, 1vw, 0.8rem)',
            fontWeight: '900',
            lineHeight: '1.08',
            textShadow: '0 3px 20px rgba(0,0,0,0.25)',
            letterSpacing: '-1px'
          }}>
            Welcome to ShopEase
          </h1>

          {/* Subheading */}
          <p style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
            marginBottom: 'clamp(0.8rem, 2.2vw, 1.2rem)',
            maxWidth: '820px',
            margin: '0 auto clamp(1.25rem, 3vw, 1.6rem)',
            lineHeight: '1.5',
            fontWeight: '400',
            opacity: '0.95'
          }}>
            Discover 50+ amazing products with unbeatable prices.<br/>
            Your perfect shopping experience starts here! 🎉
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex',
            gap: 'clamp(0.5rem, 1vw, 0.8rem)',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 'clamp(0.5rem, 1.1vw, 0.7rem)'
          }}>
            <Link to="/products">
              <button className="btn btn-lg" style={{ 
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                🛒 Shop Now
              </button>
            </Link>
            
            <Link to="/signup">
              <button className="btn btn-lg" style={{ 
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                ✨ Join Free
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 'clamp(0.75rem, 2vw, 1.25rem)',
            maxWidth: '760px',
            margin: '0 auto'
          }}>
            <div style={{
              padding: 'clamp(1rem, 2vw, 1.5rem)',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900' }}>50+</div>
              <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', opacity: 0.9 }}>Products</div>
            </div>
            <div style={{
              padding: 'clamp(1rem, 2vw, 1.5rem)',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900' }}>FREE</div>
              <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', opacity: 0.9 }}>Shipping</div>
            </div>
            <div style={{
              padding: 'clamp(1rem, 2vw, 1.5rem)',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900' }}>24/7</div>
              <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', opacity: 0.9 }}>Support</div>
            </div>
          </div>

          {/* Scroll Down Arrow */}
          <div style={{
            position: 'absolute',
            bottom: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            animation: 'bounce 2s ease-in-out infinite',
            cursor: 'pointer',
            opacity: 0.8
          }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
            ⬇️
          </div>
        </div>

        {/* CSS Animations */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-30px); }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </div>

      {/* Products Section - Responsive Grid */}
  <div style={{ padding: 'clamp(2rem, 3.5vw, 3rem) clamp(1.5rem, 3vw, 2rem)' }}>
        <h2 style={{ 
          textAlign: 'center', 
          marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          color: '#2d3748',
          fontWeight: '800'
        }}>
          All Products ({products.length})
        </h2>
        
        {/* Responsive Grid - 1 col mobile, 2 col tablet, 3-4 col desktop */}
        <div 
          className="products-grid"
          style={{ 
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 clamp(0.5rem, 2vw, 1rem)'
          }}>
          {products.length === 0 ? (
            <p style={{ 
              textAlign: 'center', 
              gridColumn: '1 / -1',
              fontSize: '1.2rem',
              color: '#718096'
            }}>
              No products available
            </p>
          ) : (
            products.map(product => (
              <ProductCard key={product._id} product={product} addToCart={addToCart} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
