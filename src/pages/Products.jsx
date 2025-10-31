import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1000]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        
        // Set price range based on products
        if (data.length > 0) {
          const prices = data.map(p => p.price);
          setPriceRange([0, Math.max(...prices)]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setTimeout(() => setLoading(false), 500); // Smooth loading transition
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    // Filter by search term
    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort products
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, sortBy, products]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Decorations */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        animation: 'float 20s ease-in-out infinite'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-5%',
        width: '600px',
        height: '600px',
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '50%',
        filter: 'blur(90px)',
        animation: 'float 25s ease-in-out infinite reverse'
      }}></div>
      
      {/* Hero Section */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        padding: 'clamp(4rem, 8vw, 6rem) 2rem clamp(2rem, 4vw, 3rem)',
        color: 'white'
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'slideDown 0.8s ease-out'
        }}>
          <span style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            display: 'block',
            marginBottom: '1rem',
            animation: 'bounce 2s ease-in-out infinite'
          }}>
            🛍️
          </span>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '900',
            marginBottom: '1rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            letterSpacing: '-0.02em',
            background: 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.8) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Explore Our Collection
          </h1>
          <p style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            opacity: 0.95,
            maxWidth: '700px',
            margin: '0 auto',
            fontWeight: '500',
            lineHeight: '1.6',
            textShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            Discover {products.length} premium products curated just for you
          </p>
        </div>
      </div>

      {/* Filters & Search Section */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '900px', // Reduced from 1300px to center better
        margin: '0 auto 2rem',
        padding: '0 clamp(1rem, 3vw, 2rem)',
        animation: 'slideUp 0.8s ease-out 0.2s both'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.95) 100%)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1)',
          border: '2px solid rgba(255,255,255,0.5)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative gradient overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            opacity: 0.8
          }}></div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', // Smaller min width
            gap: 'clamp(1rem, 3vw, 1.5rem)', // Reduced gap
            justifyItems: 'center' // Center all items
          }}>
            {/* Search */}
            <div style={{
              animation: 'fadeInUp 0.6s ease-out 0.3s both',
              width: '100%',
              maxWidth: '280px'
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center', // Center the label
                gap: '0.5rem',
                fontWeight: '800', // Made bolder
                marginBottom: '0.75rem',
                color: '#2d3748',
                fontSize: 'clamp(1rem, 2.2vw, 1.1rem)', // Slightly larger
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '1.3rem' }}>🔍</span>
                Search Products
              </label>
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1.25rem',
                  border: '2px solid #e6e9ff',
                  borderRadius: '14px',
                  fontSize: '1rem',
                  fontWeight: '500',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  background: '#fafbff',
                  color: '#2d3748'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.25)';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.background = 'white';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e6e9ff';
                  e.target.style.boxShadow = 'none';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.background = '#fafbff';
                }}
              />
            </div>

            {/* Category Filter */}
            <div style={{
              animation: 'fadeInUp 0.6s ease-out 0.4s both',
              width: '100%',
              maxWidth: '280px'
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center', // Center the label
                gap: '0.5rem',
                fontWeight: '800', // Made bolder
                marginBottom: '0.75rem',
                color: '#2d3748',
                fontSize: 'clamp(1rem, 2.2vw, 1.1rem)', // Slightly larger
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '1.3rem' }}>📂</span>
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1.25rem',
                  border: '2px solid #e6e9ff',
                  borderRadius: '14px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  outline: 'none',
                  cursor: 'pointer',
                  background: 'white',
                  color: '#667eea',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.25)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e6e9ff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div style={{
              animation: 'fadeInUp 0.6s ease-out 0.5s both',
              width: '100%',
              maxWidth: '280px'
            }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center', // Center the label
                gap: '0.5rem',
                fontWeight: '800', // Made bolder
                marginBottom: '0.75rem',
                color: '#2d3748',
                fontSize: 'clamp(1rem, 2.2vw, 1.1rem)', // Slightly larger
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '1.3rem' }}>🔄</span>
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1.25rem',
                  border: '2px solid #e6e9ff',
                  borderRadius: '14px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  outline: 'none',
                  cursor: 'pointer',
                  background: 'white',
                  color: '#667eea',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.25)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e6e9ff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <option value="default">🌟 Featured</option>
                <option value="price-low">💰 Price: Low to High</option>
                <option value="price-high">💎 Price: High to Low</option>
                <option value="name">🔤 Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count Badge */}
        <div style={{
          textAlign: 'center',
          marginTop: 'clamp(1.5rem, 3vw, 2rem)',
          animation: 'fadeIn 0.8s ease-out 0.6s both'
        }}>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
            backdropFilter: 'blur(10px)',
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            border: '2px solid rgba(255,255,255,0.3)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            color: 'white',
            fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)',
            fontWeight: '700',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.02)';
            e.target.style.boxShadow = '0 12px 35px rgba(0,0,0,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
          }}
          >
            <span style={{ opacity: 0.9 }}>Showing </span>
            <span style={{ 
              fontSize: '1.4em',
              fontWeight: '900',
              margin: '0 0.3rem',
              textShadow: '0 0 20px rgba(255,255,255,0.5)'
            }}>
              {filteredProducts.length}
            </span>
            <span style={{ opacity: 0.9 }}> of {products.length} products</span>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 clamp(1rem, 3vw, 2rem) 4rem'
      }}>
        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: 'clamp(3rem, 8vw, 6rem) 2rem'
          }}>
            <div style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2rem',
              padding: 'clamp(2rem, 5vw, 3.5rem)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
              backdropFilter: 'blur(20px)',
              borderRadius: '30px',
              border: '2px solid rgba(255,255,255,0.3)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              animation: 'fadeInScale 0.6s ease-out'
            }}>
              {/* Animated Spinner */}
              <div style={{
                width: 'clamp(60px, 15vw, 80px)',
                height: 'clamp(60px, 15vw, 80px)',
                border: '6px solid rgba(255,255,255,0.2)',
                borderTop: '6px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <div style={{
                color: 'white',
                fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                fontWeight: '700',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                textAlign: 'center'
              }}>
                Loading Amazing Products...
              </div>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: 'clamp(3rem, 8vw, 5rem) 2rem',
            animation: 'fadeInScale 0.6s ease-out'
          }}>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)',
              backdropFilter: 'blur(15px)',
              padding: 'clamp(2rem, 5vw, 3.5rem)',
              borderRadius: '30px',
              border: '2px solid rgba(255,255,255,0.3)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
            }}>
              <div style={{
                fontSize: 'clamp(4rem, 10vw, 6rem)',
                marginBottom: '1rem',
                animation: 'bounce 2s ease-in-out infinite'
              }}>
                �
              </div>
              <div style={{
                fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
                fontWeight: '700',
                color: 'white',
                textShadow: '0 2px 10px rgba(0,0,0,0.4)',
                marginBottom: '0.75rem'
              }}>
                No Products Found
              </div>
              <div style={{
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                color: 'rgba(255,255,255,0.9)',
                textShadow: '0 1px 5px rgba(0,0,0,0.3)',
                fontWeight: '500'
              }}>
                Try adjusting your filters or search terms
              </div>
            </div>
          </div>
        ) : (
          <div 
            className="products-grid"
            style={{
              animation: 'fadeIn 0.5s ease-out'
            }}
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product._id}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${Math.min(index * 0.08, 1.2)}s both`
                }}
              >
                <ProductCard product={product} addToCart={addToCart} />
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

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

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(20px, -20px) rotate(5deg); }
          66% { transform: translate(-20px, 20px) rotate(-5deg); }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Products;
