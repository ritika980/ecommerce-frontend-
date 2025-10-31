import React, { useState } from 'react';

function ProductCard({ product, addToCart }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  return (
    <div className="product-card" style={{
      position: 'relative',
      zIndex: 0,
      border: '2px solid #e6e9ff',
      padding: '1.25rem',
      borderRadius: '16px',
      width: '100%',
      boxShadow: '0 4px 20px rgba(102, 126, 234, 0.12)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      background: 'white',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'visible',
      margin: '0',
      boxSizing: 'border-box'
    }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = 'translateY(-8px) scale(1.02)';
        el.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.25)';
        el.style.borderColor = '#667eea';
        el.style.zIndex = '10';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = 'translateY(0) scale(1)';
        el.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.12)';
        el.style.borderColor = '#e6e9ff';
        el.style.zIndex = '0';
      }}
    >
      <div className="product-image-wrap" style={{
        width: '100%',
        paddingTop: '100%', /* 1:1 aspect ratio */
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '12px',
        background: 'linear-gradient(180deg, rgba(102,126,234,0.06), rgba(118,75,162,0.04))',
        marginBottom: '1.5rem',
        border: '2px solid rgba(102, 126, 234, 0.15)',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.08)'
      }}>
        {/* skeleton / placeholder behind the image */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8fafc'
        }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#eef2ff"/><path d="M8 15l2.5-3 2 2.5L16 11l4 6H6z" fill="#c7d2fe"/></svg>
        </div>
        <img
          src={product.image || ''}
          alt={product.name}
          title={product.name}
          loading="lazy"
          onError={(e) => {
            // fall back to a simple SVG placeholder when image fails to load
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="%23f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="%23667eea">Image not available</text></svg>';
            e.currentTarget.style.objectFit = 'contain';
            setImgLoaded(true);
          }}
          onLoad={() => setImgLoaded(true)}
          className="img-cover"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '10px',
            border: '2px solid rgba(102,126,234,0.12)',
            transition: 'opacity 300ms ease',
            opacity: imgLoaded ? 1 : 0,
            zIndex: 1
          }}
        />
      </div>
      <h3 style={{ 
        fontSize: 'clamp(0.95rem, 1.6vw, 1.05rem)', 
        margin: '0.35rem 0', 
        color: '#2d3748',
        fontWeight: '700',
        lineHeight: '1.3',
        minHeight: '2.6em',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
        {product.name}
      </h3>
      {product.category && (
        <p style={{ 
          fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)', 
          color: '#667eea', 
          margin: '0.25rem 0',
          fontWeight: '600',
          background: '#f0f2ff',
          padding: '4px 10px',
          borderRadius: '8px',
          display: 'inline-block',
          width: 'fit-content'
        }}>
          {product.category}
        </p>
      )}
      <p style={{ 
        fontSize: 'clamp(1.15rem, 2.2vw, 1.25rem)', 
        fontWeight: '800', 
        color: '#667eea', 
        margin: '0.5rem 0',
        flex: 1
      }}>
        Rs{product.price}
      </p>
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          addToCart(product);
        }} 
        className="btn btn-block"
        style={{ 
          marginTop: 'auto'
        }}
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
