/**
 * 🎯 QUICK START EXAMPLES
 * Copy-paste these examples to create pages with identical styling
 */

// ========================================
// Example 1: Login Page with Shared Components
// ========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FormContainer,
  FormCard,
  FormHeader,
  FormGroup,
  FormInput,
  FormButton,
  FormDivider,
  FormLink,
  CloseButton,
  ErrorMessage
} from '../components/SharedComponents';

function LoginExample() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Your login logic here
  };

  return (
    <FormContainer showCircles={true}>
      <CloseButton to="/" text="✕ Close" />
      
      <FormCard>
        <FormHeader 
          emoji="🔐"
          title="Welcome Back!"
          subtitle="Login to continue shopping"
        />
        
        {error && <ErrorMessage message={error} />}
        
        <form onSubmit={handleSubmit}>
          <FormGroup label="Email" htmlFor="email" emoji="📧">
            <FormInput
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
            />
          </FormGroup>
          
          <FormGroup label="Password" htmlFor="password" emoji="🔒">
            <FormInput
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              minLength={6}
            />
          </FormGroup>
          
          <FormButton type="submit" loading={loading}>
            ✨ Login Now
          </FormButton>
        </form>
        
        <FormDivider text="OR" />
        
        <p className="text-center text-secondary font-semibold text-lg">
          Don't have an account?{' '}
          <FormLink to="/signup">Sign up here →</FormLink>
        </p>
      </FormCard>
    </FormContainer>
  );
}

// ========================================
// Example 2: Signup Page with Shared Components
// ========================================

function SignupExample() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <FormContainer showCircles={true}>
      <CloseButton to="/" text="✕ Close" />
      
      <FormCard>
        <FormHeader 
          emoji="✨"
          title="Create Account"
          subtitle="Join thousands of happy shoppers"
        />
        
        {error && <ErrorMessage message={error} />}
        
        <form onSubmit={handleSubmit}>
          <FormGroup label="Full Name" htmlFor="name" emoji="👤">
            <FormInput
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </FormGroup>
          
          <FormGroup label="Email" htmlFor="email" emoji="📧">
            <FormInput
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
            />
          </FormGroup>
          
          <FormGroup label="Password" htmlFor="password" emoji="🔒">
            <FormInput
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password (min 6 characters)"
              required
              minLength={6}
            />
          </FormGroup>
          
          <FormButton type="submit" loading={loading}>
            🎉 Sign Up Now
          </FormButton>
        </form>
        
        <FormDivider text="OR" />
        
        <p className="text-center text-secondary font-semibold text-lg">
          Already have an account?{' '}
          <FormLink to="/login">Login here →</FormLink>
        </p>
      </FormCard>
    </FormContainer>
  );
}

// ========================================
// Example 3: Home Page with Shared Components
// ========================================

import { Link } from 'react-router-dom';
import { HeroSection, StatsSection, Section, ProductGridContainer } from '../components/SharedComponents';
import ProductCard from '../components/ProductCard';

function HomeExample() {
  const stats = [
    { number: '1000+', label: 'Products' },
    { number: '50K+', label: 'Happy Customers' },
    { number: '4.9★', label: 'Rating' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="🛍️ Welcome to ShopEase"
        subtitle="Discover amazing products at unbeatable prices. Free shipping on orders over $50!"
        buttons={
          <>
            <Link to="/products">
              <button className="btn btn-large">🛒 Shop Now</button>
            </Link>
            <Link to="/signup">
              <button className="btn-secondary btn-large">✨ Join Free</button>
            </Link>
          </>
        }
      />
      
      {/* Stats Section */}
      <StatsSection stats={stats} />
      
      {/* Featured Products */}
      <Section>
        <ProductGridContainer title="✨ Featured Products">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </ProductGridContainer>
      </Section>
    </>
  );
}

// ========================================
// Example 4: Products Page with Shared Components
// ========================================

function ProductsExample() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  return (
    <div className="page-container" style={{ background: '#f8f9ff' }}>
      <Section>
        <ProductGridContainer title="🛍️ All Products">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </ProductGridContainer>
      </Section>
    </div>
  );
}

// ========================================
// Example 5: Using Utility Classes Only (No Components)
// ========================================

function UtilityClassesExample() {
  return (
    <div className="page-container">
      <div className="page-content">
        {/* Card with utilities */}
        <div className="card p-xl mb-xl">
          <h2 className="section-title">My Title</h2>
          <p className="text-secondary text-lg mb-md">
            Some description text here
          </p>
          <button className="btn">Click Me</button>
        </div>
        
        {/* Flex layout */}
        <div className="flex flex-between gap-md mb-lg">
          <div className="card-white p-lg">Card 1</div>
          <div className="card-white p-lg">Card 2</div>
        </div>
        
        {/* Form with utilities */}
        <form className="card p-xl">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="Email" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Password" />
          </div>
          
          <button className="form-button" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

// ========================================
// Example 6: Custom Page with Mixed Approach
// ========================================

function CustomPageExample() {
  return (
    <>
      {/* Use HeroSection component */}
      <HeroSection 
        title="About Us"
        subtitle="Learn more about our story"
      />
      
      {/* Use utility classes for custom content */}
      <div className="page-container" style={{ background: 'white' }}>
        <div className="page-content">
          <div className="flex flex-col gap-xl mt-2xl mb-2xl">
            {/* Card 1 */}
            <div className="card p-2xl">
              <h2 className="text-2xl font-extrabold text-primary mb-md">
                Our Mission
              </h2>
              <p className="text-lg text-secondary font-medium">
                To provide the best shopping experience...
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="card-glass p-2xl">
              <h2 className="text-2xl font-extrabold text-primary mb-md">
                Our Values
              </h2>
              <ul className="text-lg text-secondary">
                <li className="mb-sm">✓ Customer First</li>
                <li className="mb-sm">✓ Quality Products</li>
                <li className="mb-sm">✓ Fast Shipping</li>
              </ul>
            </div>
            
            {/* Call to Action */}
            <div className="text-center mt-xl">
              <Link to="/products">
                <button className="btn btn-large">
                  🛒 Start Shopping
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ========================================
// Example 7: Product Card with Utilities
// ========================================

function ProductCardExample({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img 
          src={product.image} 
          alt={product.name}
          className="img-cover"
        />
      </div>
      
      <h3 className="text-lg font-bold text-primary mb-xs">
        {product.name}
      </h3>
      
      <p className="text-secondary text-sm mb-md">
        {product.description}
      </p>
      
      <div className="flex flex-between mb-md">
        <span className="text-2xl font-extrabold text-primary">
          ${product.price}
        </span>
        <span className="text-sm text-secondary">
          {product.countInStock} in stock
        </span>
      </div>
      
      <button className="btn w-full">
        🛒 Add to Cart
      </button>
    </div>
  );
}

export {
  LoginExample,
  SignupExample,
  HomeExample,
  ProductsExample,
  UtilityClassesExample,
  CustomPageExample,
  ProductCardExample
};
