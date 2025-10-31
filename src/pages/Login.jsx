import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../context/useAuth';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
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
    <div className="login-page-container" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: 'clamp(1.5rem, 4vw, 2.5rem) clamp(1rem, 3vw, 2rem)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      {/* Animated decorative circles */}
      <div className="decorative-circle decorative-circle-1" style={{
        position: 'absolute',
        top: '-100px',
        right: '-100px',
        width: 'clamp(250px, 35vw, 400px)',
        height: 'clamp(250px, 35vw, 400px)',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.1)',
        filter: 'blur(60px)',
        zIndex: 0,
        animation: 'floatSlow 25s ease-in-out infinite'
      }}></div>
      <div className="decorative-circle decorative-circle-2" style={{
        position: 'absolute',
        bottom: '-120px',
        left: '-120px',
        width: 'clamp(300px, 45vw, 500px)',
        height: 'clamp(300px, 45vw, 500px)',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
        filter: 'blur(70px)',
        zIndex: 0,
        animation: 'floatSlow 30s ease-in-out infinite reverse'
      }}></div>
      <div className="decorative-circle decorative-circle-3" style={{
        position: 'absolute',
        top: '50%',
        right: '15%',
        width: 'clamp(200px, 25vw, 280px)',
        height: 'clamp(200px, 25vw, 280px)',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
        filter: 'blur(50px)',
        zIndex: 0,
        animation: 'floatSlow 20s ease-in-out infinite'
      }}></div>

      {/* Close button - top right corner */}
      <Link to="/" className="close-button-link" style={{
        position: 'absolute',
        top: 'clamp(1rem, 3vw, 2rem)',
        right: 'clamp(1rem, 3vw, 2rem)',
        textDecoration: 'none',
        zIndex: 10
      }}>
        <button className="close-button" style={{
          padding: '0.75rem 1.25rem',
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          color: 'white',
          border: '2px solid rgba(255,255,255,0.25)',
          borderRadius: '12px',
          fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          minHeight: '44px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        }}
        >
          <span style={{ fontSize: '1.2rem' }}>✕</span>
          <span>Close</span>
        </button>
      </Link>

      {/* Main Sign-In Form Card */}
      <div className="signin-card" style={{
        maxWidth: '480px',
        width: '100%',
        padding: 'clamp(2rem, 5vw, 3rem) clamp(1.75rem, 4vw, 2.5rem)',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.1)',
        position: 'relative',
        zIndex: 1,
        animation: 'fadeInUp 0.6s ease-out'
      }}>
        {/* Header Section */}
        <div className="signin-header" style={{ 
          textAlign: 'center', 
          marginBottom: 'clamp(2rem, 4vw, 2.5rem)'
        }}>
          <div className="icon-wrapper" style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 3rem)', 
            marginBottom: '1rem',
            display: 'inline-block',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            🔐
          </div>
          <h1 className="signin-title" style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            color: '#1a202c',
            marginBottom: '0.5rem',
            fontWeight: '700',
            letterSpacing: '-0.5px'
          }}>Sign In</h1>
          <p className="signin-subtitle" style={{ 
            color: '#718096', 
            fontSize: 'clamp(0.95rem, 2.2vw, 1rem)', 
            fontWeight: '400',
            lineHeight: '1.5'
          }}>Welcome back! Please enter your details</p>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="error-message" style={{ 
            color: '#dc2626', 
            background: '#fef2f2', 
            padding: '1rem 1.25rem', 
            borderRadius: '12px',
            marginBottom: '1.5rem', 
            textAlign: 'center',
            fontSize: '0.9rem',
            fontWeight: '500',
            border: '1px solid #fecaca',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            animation: 'shake 0.4s ease-in-out'
          }}>
            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
            <span>{error}</span>
          </div>
        )}
        
        {/* Sign-In Form */}
        <form className="signin-form" onSubmit={handleSubmit}>
          {/* Email Input Field */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#374151',
              fontWeight: '600',
              fontSize: 'clamp(0.9rem, 2.2vw, 0.95rem)'
            }} htmlFor="signin-email">
              Email Address
            </label>
            <input
              type="email"
              id="signin-email"
              className="form-input email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email address"
              autoComplete="email"
              style={{ 
                width: '100%', 
                padding: '0.875rem 1rem',
                borderRadius: '10px',
                border: '2px solid #e5e7eb',
                fontSize: 'clamp(0.95rem, 2.3vw, 1rem)',
                transition: 'all 0.25s ease',
                outline: 'none',
                backgroundColor: '#f9fafb',
                color: '#1f2937',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                display: 'block'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.backgroundColor = 'white';
                e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.backgroundColor = '#f9fafb';
                e.target.style.boxShadow = 'none';
              }}
              onMouseEnter={(e) => {
                if (e.target !== document.activeElement) {
                  e.target.style.borderColor = '#d1d5db';
                }
              }}
              onMouseLeave={(e) => {
                if (e.target !== document.activeElement) {
                  e.target.style.borderColor = '#e5e7eb';
                }
              }}
            />
          </div>
          
          {/* Password Input Field with Show/Hide Icon */}
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#374151',
              fontWeight: '600',
              fontSize: 'clamp(0.9rem, 2.2vw, 0.95rem)'
            }} htmlFor="signin-password">
              Password
            </label>
            <div className="password-input-wrapper" style={{ 
              position: 'relative',
              width: '100%'
            }}>
              <input
                type={showPassword ? "text" : "password"}
                id="signin-password"
                className="form-input password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{ 
                  width: '100%', 
                  padding: '0.875rem 3.25rem 0.875rem 1rem',
                  borderRadius: '10px',
                  border: '2px solid #e5e7eb',
                  fontSize: 'clamp(0.95rem, 2.3vw, 1rem)',
                  transition: 'all 0.25s ease',
                  outline: 'none',
                  backgroundColor: '#f9fafb',
                  color: '#1f2937',
                  fontFamily: 'inherit',
                  boxSizing: 'border-box',
                  display: 'block'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.backgroundColor = 'white';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.backgroundColor = '#f9fafb';
                  e.target.style.boxShadow = 'none';
                }}
                onMouseEnter={(e) => {
                  if (e.target !== document.activeElement) {
                    e.target.style.borderColor = '#d1d5db';
                  }
                }}
                onMouseLeave={(e) => {
                  if (e.target !== document.activeElement) {
                    e.target.style.borderColor = '#e5e7eb';
                  }
                }}
              />
              {/* Show/Hide Password Eye Icon */}
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
                style={{
                  position: 'absolute',
                  right: '0.875rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  color: '#9ca3af',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  minWidth: '36px',
                  minHeight: '36px',
                  borderRadius: '6px',
                  zIndex: 10
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#667eea';
                  e.currentTarget.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#9ca3af';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="forgot-password-wrapper" style={{ 
            textAlign: 'right', 
            marginBottom: '1.5rem' 
          }}>
            <Link 
              to="/forgot-password" 
              className="forgot-password-link"
              style={{
                color: '#667eea',
                fontSize: 'clamp(0.875rem, 2vw, 0.9rem)',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#764ba2';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#667eea';
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Forgot Password?
            </Link>
          </div>
          
          {/* Submit Button with Uniform Style */}
          <button
            type="submit"
            className="btn btn-block"
            disabled={loading}
          >
            {loading ? (
              <>
                <span style={{ 
                  animation: 'spin 1s linear infinite',
                  display: 'inline-block'
                }}>⏳</span>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <span>→</span>
              </>
            )}
          </button>
        </form>
        
        {/* Divider */}
        <div className="divider" style={{
          margin: '2rem 0',
          textAlign: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{ 
            flex: 1, 
            height: '1px', 
            background: '#e5e7eb'
          }}></div>
          <span style={{ 
            color: '#9ca3af', 
            fontSize: '0.85rem', 
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>OR</span>
          <div style={{ 
            flex: 1, 
            height: '1px', 
            background: '#e5e7eb'
          }}></div>
        </div>
        
        {/* Create New Account Link */}
        <div className="signup-redirect" style={{ 
          textAlign: 'center',
          marginBottom: '1.5rem'
        }}>
          <p style={{ 
            color: '#6b7280',
            fontSize: 'clamp(0.9rem, 2.2vw, 0.95rem)',
            fontWeight: '400',
            margin: 0,
            lineHeight: '1.6'
          }}>
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              className="signup-link"
              style={{ 
                color: '#667eea', 
                textDecoration: 'none',
                fontWeight: '700',
                transition: 'all 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#764ba2';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#667eea';
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Create new account
              <span style={{ fontSize: '1.1em' }}>→</span>
            </Link>
          </p>
        </div>

        {/* Test Account Info */}
        <div className="test-account-info" style={{
          padding: '1rem',
          background: '#f0fdf4',
          borderRadius: '10px',
          border: '1px solid #86efac',
          textAlign: 'center'
        }}>
          <p style={{
            color: '#166534',
            fontSize: 'clamp(0.85rem, 2vw, 0.9rem)',
            fontWeight: '600',
            margin: 0,
            lineHeight: '1.6'
          }}>
            <span style={{ fontSize: '1.1rem' }}>💡</span> <strong>Test Account</strong><br/>
            <code style={{ 
              fontSize: '0.85rem',
              background: 'rgba(22, 101, 52, 0.1)',
              padding: '0.25rem 0.5rem',
              borderRadius: '5px',
              display: 'inline-block',
              marginTop: '0.25rem',
              fontFamily: 'monospace'
            }}>
              admin@shopease.com / admin123
            </code>
          </p>
        </div>
      </div>

      {/* Modern CSS Animations and Responsive Styles */}
      <style>{`
        /* Smooth Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        @keyframes floatSlow {
          0%, 100% { 
            transform: translate(0, 0);
          }
          33% { 
            transform: translate(30px, -30px);
          }
          66% { 
            transform: translate(-20px, 20px);
          }
        }

        @keyframes shake {
          0%, 100% { 
            transform: translateX(0); 
          }
          25% { 
            transform: translateX(-10px); 
          }
          50% { 
            transform: translateX(10px); 
          }
          75% { 
            transform: translateX(-5px); 
          }
        }

        @keyframes spin {
          from { 
            transform: rotate(0deg); 
          }
          to { 
            transform: rotate(360deg); 
          }
        }

        /* Input Field Styles for Perfect Alignment */
        .form-input {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }

        .password-input-wrapper {
          position: relative;
          width: 100%;
        }

        /* Ensure password input matches email input exactly */
        .password-input {
          padding-right: 3.25rem !important;
        }

        /* Eye icon positioning */
        .toggle-password-btn {
          pointer-events: all;
          z-index: 10;
        }

        .toggle-password-btn:focus {
          outline: 2px solid #667eea;
          outline-offset: 2px;
        }

        .toggle-password-btn:active {
          transform: translateY(-50%) scale(0.95);
        }

        /* Mobile-First Responsive Design */
        @media (max-width: 480px) {
          .signin-card {
            padding: 1.5rem 1.25rem !important;
            margin: 0.5rem !important;
          }

          .decorative-circle-3 {
            display: none !important;
          }

          .close-button span:last-child {
            display: none !important;
          }

          input[type="email"],
          input[type="password"],
          input[type="text"] {
            font-size: 16px !important; /* Prevent iOS zoom */
          }

          /* Adjust eye icon for mobile */
          .toggle-password-btn {
            right: 0.625rem !important;
            min-width: 40px !important;
            min-height: 40px !important;
          }

          .password-input {
            padding-right: 3rem !important;
          }
        }

        /* Tablet Responsive (481px - 768px) */
        @media (min-width: 481px) and (max-width: 768px) {
          .signin-card {
            max-width: 90% !important;
            padding: 2rem 1.75rem !important;
          }
        }

        /* Desktop (769px+) */
        @media (min-width: 769px) {
          .signin-card {
            max-width: 480px !important;
          }

          .submit-btn:hover {
            transform: translateY(-2px) !important;
          }
        }

        /* Landscape Mobile */
        @media (max-height: 600px) and (orientation: landscape) {
          .login-page-container {
            padding: 1rem !important;
          }

          .signin-card {
            padding: 1.25rem !important;
          }

          .signin-header {
            margin-bottom: 1rem !important;
          }

          .icon-wrapper {
            font-size: 2rem !important;
            margin-bottom: 0.5rem !important;
          }
        }

        /* High DPI Displays (Retina) */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .signin-card {
            box-shadow: 0 20px 60px rgba(0,0,0,0.25) !important;
          }
        }

        /* Reduced Motion for Accessibility */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* Focus Visible for Keyboard Navigation */
        *:focus-visible {
          outline: 2px solid #667eea !important;
          outline-offset: 2px !important;
        }

        /* Smooth Scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* iOS Specific Fixes */
        input[type="text"],
        input[type="email"],
        input[type="password"] {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }

        /* Remove autofill yellow background */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #f9fafb inset !important;
          box-shadow: 0 0 0 1000px #f9fafb inset !important;
          -webkit-text-fill-color: #1f2937 !important;
        }

        /* Print Styles */
        @media print {
          .decorative-circle,
          .close-button-link {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
