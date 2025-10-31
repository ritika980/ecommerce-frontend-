import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../context/useAuth';

function Navbar({ cart = [] }) {
  const { isAuthenticated, user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const cartCount = (cart && cart.length) || 0;

  return (
    <nav className="site-nav" role="navigation" aria-label="Main navigation">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-emoji">🛍️</span>
          <span className="brand-text">ShopEase</span>
        </Link>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          {open ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <Link to="/" className="nav-link">🏠 Home</Link>
          <Link to="/products" className="nav-link">📦 Products</Link>
          <Link to="/cart" className="nav-link nav-cta">🛒 Cart <span className="cart-badge">{cartCount}</span></Link>

          {isAuthenticated ? (
            <>
              {user?.isAdmin && (
                <Link to="/admin" className="nav-link nav-admin">⚙️ Admin</Link>
              )}
              <span className="nav-user">👋 {user?.name || user?.email}</span>
              <button className="btn-ghost" onClick={logout}>🚪 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">🔐 Login</Link>
              <Link to="/signup" className="btn-primary">✨ Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
