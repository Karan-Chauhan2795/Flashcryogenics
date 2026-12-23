import React, { useState, useEffect, Suspense, lazy, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import './Product.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import productData from '../../data/productData'

// Lazy load components with preloading
const Footer = lazy(() => {
  // Simulate component preloading
  const preloadComponent = import('../../Components/Footer/Footer');
  return preloadComponent;
});

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

function Product() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || 'all');

  // Refs for GSAP animations
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const productsRef = useRef(null);
  const productCardsRef = useRef([]);

  // Initialize animations on component mount
  useEffect(() => {
    // Hero section animation - with safety checks
    if (heroRef.current && heroRef.current.querySelector('.product-content')) {
      gsap.fromTo(heroRef.current.querySelector('.product-content'),
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      );
    }

    // Featured products section animation - with safety checks
    if (featuredRef.current && featuredRef.current.querySelector('h2')) {
      gsap.fromTo(featuredRef.current.querySelector('h2'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 80%'
          }
        }
      );
    }

    // Featured product cards animation - with safety checks
    if (featuredRef.current) {
      const cards = featuredRef.current.querySelectorAll('.product-card');
      if (cards.length > 0) {
        gsap.fromTo(cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: featuredRef.current,
              start: 'top 70%'
            }
          }
        );
      }
    }

    // Info section title animation - with safety checks
    if (productsRef.current && productsRef.current.querySelector('h2')) {
      gsap.fromTo(productsRef.current.querySelector('h2'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: productsRef.current,
            start: 'top 80%'
          }
        }
      );
    }      // Info cards animation - with safety check
    if (productsRef.current) {
      const infoCards = productsRef.current.querySelectorAll('.info-card');
      if (infoCards && infoCards.length > 0) {
        gsap.fromTo(infoCards,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.5,
            scrollTrigger: {
              trigger: productsRef.current,
              start: 'top 85%'
            }
          }
        );
      }
    }
  }, []);
  // Effect for animating product cards when category changes
  useEffect(() => {
    if (productsRef.current) {
      const cards = productsRef.current.querySelectorAll('.product-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(cards,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out' }
        );
      }
    }
  }, [selectedCategory]);// Using the shared product data
  const products = productData;

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory);

  const categoryOptions = [
    { value: 'all', label: 'All Products' },
    { value: 'gas-liquification', label: 'Gas Liquification' },
    { value: 'biomed', label: 'Bio-Med' },
    { value: 'freeze-drying', label: 'Freeze Drying' },
    { value: 'customized', label: 'Customized' }
  ];

  useEffect(() => {
    const category = searchParams.get('category') || 'all';
    setSelectedCategory(categoryOptions.some(option => option.value === category) ? category : 'all');
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchParams(category === 'all' ? {} : { category });
  };

  // Get category options
  const categories = categoryOptions;

  return (
    <div className="product-page">      {/* Hero Section */}
      <div className="product-hero" ref={heroRef}>
        <div className="product-content">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Products</span>
          </div>
          <h1>Cryo-Products</h1>
        </div>
      </div>
      {/* Featured Products Section */}
      <section className="featured-products" ref={featuredRef}>
        <h2>Our Premium Products</h2>
        <div className="featured-grid">
          <aside className="product-sidebar">
            <h3>Product Categories</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category.value}
                  className={`category-item ${selectedCategory === category.value ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category.value)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </aside>
          <div className="product-grid">
            {filteredProducts.map(product => (
              <Link key={product.id} to={`/items/${product.id}`} className="product-card-link">
                <div className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.summary}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>{/* Additional Info Section */}
      <section className="product-info-section" ref={productsRef}>
        <h2>Why Choose Our Products</h2>
        <div className="info-container">
          <div className="info-card">
            <div className="info-icon">🌡️</div>
            <h3>Temperature Resistant</h3>
            <p>Our products are designed to withstand extreme temperatures as low as -196°C, ensuring reliable performance in the most demanding environments.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🛡️</div>
            <h3>Superior Quality</h3>
            <p>Built with high-grade materials including specialized alloys that maintain strength and ductility at cryogenic temperatures.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">⚙️</div>
            <h3>Precision Engineering</h3>
            <p>Each product undergoes rigorous testing to ensure perfect operation and adherence to international safety standards.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🔧</div>
            <h3>Easy Maintenance</h3>
            <p>Designed with serviceability in mind, our products feature accessible components and long maintenance intervals.</p>
          </div>
        </div>
      </section>
      {/* Footer with improved loading handling */}
      <Suspense fallback={
        <div className="section-loading">
          <div className="loading-pulse"></div>
          <p>Loading footer...</p>
        </div>}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default Product