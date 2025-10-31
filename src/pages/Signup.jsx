import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../context/useAuth';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 'calc(100vh - 64px)',
      padding: 'clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 1.25rem)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute',
        top: '-120px',
        left: '-120px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        filter: 'blur(60px)',
        zIndex: 0
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        right: '-100px',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        filter: 'blur(50px)',
        zIndex: 0
      }}></div>
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '15%',
        width: '220px',
        height: '220px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        filter: 'blur(45px)',
        zIndex: 0
      }}></div>

      {/* Close button - Maximum visibility */}
      <Link to="/" style={{
        position: 'absolute',
        top: 'clamp(1rem, 3vw, 2rem)',
        right: 'clamp(1rem, 3vw, 2rem)',
        textDecoration: 'none',
        zIndex: 1000
      }}>
        <button style={{
          padding: '0.75rem 1.5rem',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          color: '#667eea',
          border: '2px solid white',
          borderRadius: '12px',
          fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
          fontWeight: '700',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          minHeight: '44px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'white';
          e.currentTarget.style.color = '#764ba2';
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
          e.currentTarget.style.color = '#667eea';
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        }}
        >
          <span style={{ 
            fontSize: '1.4rem',
            lineHeight: '1',
            fontWeight: '900',
            color: 'inherit'
          }}>✕</span>
          <span style={{ fontWeight: '600' }}>Close</span>
        </button>
      </Link>

      <div style={{
        maxWidth: '520px',
        width: '100%',
        padding: 'clamp(1.5rem, 4vw, 2.25rem) clamp(1.25rem, 4vw, 2rem)',
        background: 'rgba(255,255,255,0.98)',
        backdropFilter: 'blur(8px)',
        borderRadius: 'clamp(14px, 3vw, 20px)',
        boxShadow: '0 18px 60px rgba(0,0,0,0.25)',
        position: 'relative',
        zIndex: 1,
        border: '1px solid rgba(255,255,255,0.5)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
          <div style={{ fontSize: 'clamp(2.5rem, 6vw, 3.2rem)', marginBottom: '0.75rem' }}>✨</div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 1.9rem)',
            color: '#2d3748',
            marginBottom: '0.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.3px'
          }}>Create Account</h2>
          <p style={{ color: '#718096', fontSize: 'clamp(0.9rem, 2.5vw, 1rem)', fontWeight: '500' }}>Join ShopEase and start shopping today</p>
        </div>
        
        {error && (
          <div style={{ 
            color: '#e74c3c', 
            background: 'linear-gradient(135deg, #fee 0%, #fdd 100%)', 
            padding: '1rem 1.25rem', 
            borderRadius: '12px',
            marginBottom: '1.5rem', 
            textAlign: 'center',
            fontSize: '0.95rem',
            fontWeight: '600',
            border: '2px solid #e74c3c',
            boxShadow: '0 4px 12px rgba(231, 76, 60, 0.2)'
          }}>
            ⚠️ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#2d3748',
              fontWeight: '700',
              fontSize: '1rem'
            }} htmlFor="signup-name">
              👤 Full Name
            </label>
            <input
              type="text"
              id="signup-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your name"
              style={{ 
                width: '100%', 
                padding: '0.9rem 1rem',
                borderRadius: '10px',
                border: '1.5px solid #e2e8f0',
                fontSize: '1rem',
                transition: 'all 0.18s',
                outline: 'none',
                backgroundColor: '#fafbff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = 'white';
                e.target.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.25)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8f9ff';
                e.target.style.boxShadow = '0 3px 10px rgba(0,0,0,0.06)';
                e.target.style.transform = 'translateY(0)';
              }}
            />
          </div>
          
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#2d3748',
              fontWeight: '700',
              fontSize: '1rem'
            }} htmlFor="signup-email">
              📧 Email Address
            </label>
            <input
              type="email"
              id="signup-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              style={{ 
                width: '100%', 
                padding: '0.9rem 1rem',
                borderRadius: '10px',
                border: '1.5px solid #e2e8f0',
                fontSize: '1rem',
                transition: 'all 0.18s',
                outline: 'none',
                backgroundColor: '#fafbff',
                boxShadow: '0 3px 10px rgba(0,0,0,0.06)',
                fontWeight: '500'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#764ba2';
                e.target.style.backgroundColor = 'white';
                e.target.style.boxShadow = '0 6px 25px rgba(118, 75, 162, 0.25)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#f8f9ff';
                e.target.style.boxShadow = '0 3px 10px rgba(0,0,0,0.06)';
                e.target.style.transform = 'translateY(0)';
              }}
            />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#2d3748',
              fontWeight: '700',
              fontSize: '1rem'
            }} htmlFor="signup-password">
              🔒 Password
            </label>
            <input
              type="password"
              id="signup-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Enter Password"
              autoComplete="new-password"
              style={{ 
                width: '100%', 
                padding: '0.9rem 1rem',
                borderRadius: '10px',
                border: '1.5px solid #e2e8f0',
                fontSize: '1rem',
                transition: 'all 0.18s',
                outline: 'none',
                backgroundColor: '#fafbff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                fontWeight: '500',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = 'white';
                e.target.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.25)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.backgroundColor = '#fafbff';
                e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                e.target.style.transform = 'translateY(0)';
              }}
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="btn btn-block"
            style={{ 
              marginTop: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
          >
            {loading ? (
              <>
                <span style={{ 
                  animation: 'spin 1s linear infinite',
                  display: 'inline-block'
                }}>⏳</span>
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Sign Up Now</span>
                <span>→</span>
              </>
            )}
          </button>
        </form>
        
        <div style={{
          margin: '1.5rem 0',
          textAlign: 'center'
        }}>
          <span style={{ color: '#a0aec0', fontSize: '0.95rem', fontWeight: '700' }}>OR</span>
        </div>
        
        <p style={{ 
          textAlign: 'center', 
          color: '#4a5568',
          fontSize: '1.1rem',
          fontWeight: '600'
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ 
            color: '#667eea', 
            textDecoration: 'none',
            fontWeight: '800',
            transition: 'all 0.2s',
            borderBottom: '2px solid transparent',
            fontSize: '1.15rem'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderBottomColor = '#667eea';
            e.target.style.color = '#764ba2';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderBottomColor = 'transparent';
            e.target.style.color = '#764ba2';
          }}
          >
            Login here →
          </Link>
        </p>

        <div style={{
          marginTop: '2.5rem',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
          borderRadius: '14px',
          border: '2px solid #c084fc',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(192, 132, 252, 0.3)'
        }}>
          <p style={{
            color: '#581c87',
            fontSize: '1rem',
            fontWeight: '700',
            margin: 0,
            lineHeight: '1.8'
          }}>
            ✨ <strong style={{ fontSize: '1.1rem' }}>Join thousands of happy shoppers!</strong><br/>
            <span style={{ fontSize: '0.95rem' }}>Get exclusive deals & free shipping</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
