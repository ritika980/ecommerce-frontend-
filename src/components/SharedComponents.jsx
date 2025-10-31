/**
 * 🎨 Shared Reusable Components
 * Use these components consistently across all pages for identical styling
 */

import React from 'react';
import { Link } from 'react-router-dom';

// ========================================
// Page Container Component
// ========================================
export const PageContainer = ({ children, className = '' }) => {
  return (
    <div className={`page-container ${className}`}>
      {children}
    </div>
  );
};

// ========================================
// Form Container with Decorative Circles
// ========================================
export const FormContainer = ({ children, showCircles = true }) => {
  return (
    <div className="form-container">
      {showCircles && (
        <>
          <div className="bg-circle bg-circle-1"></div>
          <div className="bg-circle bg-circle-2"></div>
          <div className="bg-circle bg-circle-3"></div>
        </>
      )}
      {children}
    </div>
  );
};

// ========================================
// Form Card Component
// ========================================
export const FormCard = ({ children, className = '' }) => {
  return (
    <div className={`form-card ${className}`}>
      {children}
    </div>
  );
};

// ========================================
// Form Header Component
// ========================================
export const FormHeader = ({ emoji, title, subtitle }) => {
  return (
    <div className="form-header">
      {emoji && <span style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>{emoji}</span>}
      <h1 className="form-title">{title}</h1>
      {subtitle && <p className="form-subtitle">{subtitle}</p>}
    </div>
  );
};

// ========================================
// Form Group Component
// ========================================
export const FormGroup = ({ label, htmlFor, emoji, children }) => {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={htmlFor} className="form-label">
          {emoji && <span style={{ marginRight: '0.5rem' }}>{emoji}</span>}
          {label}
        </label>
      )}
      {children}
    </div>
  );
};

// ========================================
// Form Input Component
// ========================================
export const FormInput = React.forwardRef(({
  type = 'text',
  id,
  value,
  onChange,
  placeholder,
  required = false,
  minLength,
  className = '',
  ...props
}, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      minLength={minLength}
      className={`form-input ${className}`}
      {...props}
    />
  );
});

FormInput.displayName = 'FormInput';

// ========================================
// Form Button Component
// ========================================
export const FormButton = ({ 
  type = 'submit', 
  onClick, 
  disabled = false, 
  loading = false,
  children,
  className = ''
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`form-button ${className}`}
    >
      {loading ? '⏳ Loading...' : children}
    </button>
  );
};

// ========================================
// Form Divider Component
// ========================================
export const FormDivider = ({ text = 'OR' }) => {
  return (
    <div className="form-divider">
      <span>{text}</span>
    </div>
  );
};

// ========================================
// Form Link Component
// ========================================
export const FormLink = ({ to, children }) => {
  return (
    <Link to={to} className="form-link">
      {children}
    </Link>
  );
};

// ========================================
// Close Button Component
// ========================================
export const CloseButton = ({ to = '/', text = '✕ Close' }) => {
  return (
    <Link to={to} className="close-button">
      {text}
    </Link>
  );
};

// ========================================
// Hero Section Component
// ========================================
export const HeroSection = ({ title, subtitle, buttons, children }) => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        {title && <h1 className="hero-title">{title}</h1>}
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        {buttons && <div className="hero-buttons">{buttons}</div>}
        {children}
      </div>
    </div>
  );
};

// ========================================
// Card Component
// ========================================
export const Card = ({ children, variant = 'default', hover = true, className = '' }) => {
  const variantClass = variant === 'white' ? 'card-white' : variant === 'glass' ? 'card-glass' : 'card';
  return (
    <div className={`${variantClass} ${hover ? '' : 'no-hover'} ${className}`}>
      {children}
    </div>
  );
};

// ========================================
// Stats Grid Component
// ========================================
export const StatsSection = ({ stats }) => {
  return (
    <div className="stats-section">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ========================================
// Section Container Component
// ========================================
export const Section = ({ children, className = '', title }) => {
  return (
    <section className={`section ${className}`}>
      <div className="page-content">
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  );
};

// ========================================
// Button Component with Variants
// ========================================
export const Button = ({
  variant = 'primary',
  size = 'medium',
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = ''
}) => {
  const sizeClass = size === 'small' ? 'btn-small' : size === 'large' ? 'btn-large' : '';
  const variantClass = variant === 'secondary' ? 'btn-secondary' : variant === 'ghost' ? 'btn-ghost' : 'btn';
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variantClass} ${sizeClass} ${className}`}
    >
      {children}
    </button>
  );
};

// ========================================
// Product Grid Container Component
// ========================================
export const ProductGridContainer = ({ children, title }) => {
  return (
    <div className="product-grid-container">
      {title && (
        <div className="product-grid-header">
          <h2 className="section-title">{title}</h2>
        </div>
      )}
      <div className="products-grid">
        {children}
      </div>
    </div>
  );
};

// ========================================
// Error Message Component
// ========================================
export const ErrorMessage = ({ message, className = '' }) => {
  if (!message) return null;
  
  return (
    <div className={`error-message ${className}`} style={{
      padding: '1rem',
      background: '#fee',
      color: '#e74c3c',
      borderRadius: 'var(--radius-sm)',
      border: '2px solid #e74c3c',
      marginBottom: 'var(--space-md)',
      fontWeight: '600',
      textAlign: 'center'
    }}>
      ⚠️ {message}
    </div>
  );
};

// ========================================
// Success Message Component
// ========================================
export const SuccessMessage = ({ message, className = '' }) => {
  if (!message) return null;
  
  return (
    <div className={`success-message ${className}`} style={{
      padding: '1rem',
      background: '#f0fdf4',
      color: '#166534',
      borderRadius: 'var(--radius-sm)',
      border: '2px solid #86efac',
      marginBottom: 'var(--space-md)',
      fontWeight: '600',
      textAlign: 'center'
    }}>
      ✓ {message}
    </div>
  );
};

// ========================================
// Loading Spinner Component
// ========================================
export const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-2xl)',
      color: 'var(--text-secondary)'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '4px solid var(--card-border)',
        borderTop: '4px solid var(--accent)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }}></div>
      <p style={{ marginTop: 'var(--space-md)', fontWeight: '600' }}>{message}</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default {
  PageContainer,
  FormContainer,
  FormCard,
  FormHeader,
  FormGroup,
  FormInput,
  FormButton,
  FormDivider,
  FormLink,
  CloseButton,
  HeroSection,
  Card,
  StatsSection,
  Section,
  Button,
  ProductGridContainer,
  ErrorMessage,
  SuccessMessage,
  LoadingSpinner
};
