import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`${API_BASE}/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  if (loading) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;
  if (!product) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Product not found</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '2rem auto', padding: '2rem' }}>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '2rem',
          padding: '0.75rem 1.5rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
        }}
      >
        ← Back
      </button>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1', minWidth: '300px', maxWidth: '520px' }}>
          <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 12px 40px rgba(2,6,23,0.12)' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1>{product.name}</h1>
          <p style={{ fontSize: '2rem', color: '#6a11cb', fontWeight: 'bold', margin: '1rem 0' }}>Rs{product.price}</p>
          {product.category && <p><strong>Category:</strong> {product.category}</p>}
          <p><strong>In Stock:</strong> {product.countInStock || 0}</p>
          {product.description && (
            <div style={{ marginTop: '1rem' }}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
          )}
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.countInStock || 1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ width: '80px', padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          </div>
          <button
            onClick={handleAddToCart}
            disabled={(product.countInStock || 0) === 0}
            style={{
              marginTop: '1rem',
              padding: '1rem 2rem',
              background: (product.countInStock || 0) === 0 ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: (product.countInStock || 0) === 0 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: '700',
              boxShadow: (product.countInStock || 0) === 0 ? 'none' : '0 8px 25px rgba(118, 75, 162, 0.5)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              if ((product.countInStock || 0) !== 0) {
                e.target.style.transform = 'translateY(-3px) scale(1.02)';
                e.target.style.boxShadow = '0 12px 40px rgba(118, 75, 162, 0.7)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(118, 75, 162, 0.5)';
            }}
          >
            {(product.countInStock || 0) === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
