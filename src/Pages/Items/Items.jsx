import React, { useState, useEffect, useRef, Suspense, lazy } from 'react'
import { useParams, Link } from 'react-router-dom'
import './Items.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import productData from '../../data/productData'

gsap.registerPlugin(ScrollTrigger)

const Footer = lazy(() => {
  const preloadComponent = import('../../Components/Footer/Footer');
  return preloadComponent;
});

function Items() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('description');
  const [popupOpen, setPopupOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    phone: '',
    description: ''
  });

  const itemHeroRef = useRef(null);
  const itemContentRef = useRef(null);

  useEffect(() => {
    const productId = parseInt(id, 10);
    const foundProduct = productData.find(p => p.id === productId);
    setProduct(foundProduct || null);
    setLoading(false);

    if (foundProduct) {
      setSelectedImage(foundProduct.detailImage || foundProduct.images[0] || '');
      setRelatedProducts(productData.filter(p => p.category === foundProduct.category && p.id !== foundProduct.id));
    } else {
      setSelectedImage('');
      setRelatedProducts([]);
    }
  }, [id]);

  useEffect(() => {
    if (!loading && product && itemHeroRef.current) {
      gsap.fromTo(itemHeroRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo(itemHeroRef.current.querySelectorAll('.item-breadcrumb a, .item-breadcrumb span'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out' }
      );
      gsap.fromTo(itemHeroRef.current.querySelector('h1'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.15 }
      );

      if (itemContentRef.current) {
        gsap.fromTo(itemContentRef.current.children,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.12, ease: 'power2.out' }
        );
      }
    }
  }, [loading, product]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  const handleFormSubmit = (event) => {
    event.preventDefault();
    setPopupOpen(false);
    setFormData({ name: '', email: '', category: '', phone: '', description: '' });
  }

  if (loading) {
    return <div className="loading">Loading product information...</div>;
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/product" className="back-button">Return to Products</Link>
      </div>
    );
  }

  return (
    <div className="item-page">
      <div
        className="item-hero"
        ref={itemHeroRef}
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${product.detailImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="item-hero-overlay" />
        <div className="item-hero-content">
          <div className="item-breadcrumb">
            <Link to="/product">Products</Link>
            <span>›</span>
            <span>{product.category}</span>
            <span>›</span>
            <span>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="item-container">
        <div className="item-top-grid" ref={itemContentRef}>
          <div className="item-gallery">
            <div className="gallery-main-image">
              <img src={selectedImage || product.detailImage} alt={product.name} />
            </div>
            {/* <div className="gallery-thumbs">
              {product.images.map((src, index) => (
                <div
                  key={index}
                  className={`gallery-thumb ${selectedImage === src ? 'selected' : ''}`}
                  onClick={() => setSelectedImage(src)}
                >
                  <img src={src} alt={`${product.name} thumbnail ${index + 1}`} />
                </div>
              ))}
            </div> */}
          </div>

          <div className="item-summary-card">
            <div className="summary-head">
              <h2>{product.name}</h2>
              <p>{product.summary}</p>
            </div>
            <button
              type="button"
              className="inquiry-button"
              onClick={() => setPopupOpen(true)}
            >
              Inquiry Now
            </button>
          </div>
        </div>

        <div className="item-tabs">
          <button
            type="button"
            className={`tab-button ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            type="button"
            className={`tab-button ${activeTab === 'specifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('specifications')}
          >
            Specifications
          </button>
          {product.category === 'biomed' && (
            <button
              type="button"
              className={`tab-button ${activeTab === 'data' ? 'active' : ''}`}
              onClick={() => setActiveTab('data')}
            >
              Data
            </button>
          )}
        </div>

        {activeTab === 'description' && (
          <div className="description-panel">
            <div className="description-block">
              <h3>Product Overview</h3>
              <p>{product.description}</p>
            </div>
            {/* Show additional description sections only when not the Ultra-Low Temperature Cryogenic Freezer (id:1) */}
            {/* {<>
                <div className="description-block">
                  <h3>Product Structure</h3>
                  <p>{product.productStructureText}</p>
                  <div className="description-images">
                    {product.structureImages.map((src, index) => (
                      <img key={index} src={src} alt={`Structure ${index + 1}`} />
                    ))}
                  </div>
                </div>
                <div className="description-block">
                  <h3>World-leading refrigeration technology</h3>
                  <p>{product.technologyText}</p>
                  <div className="description-images">
                    {product.technologyImages.map((src, index) => (
                      <img key={index} src={src} alt={`Technology ${index + 1}`} />
                    ))}
                  </div>
                </div>
                <div className="description-block">
                  <h3>Dimension</h3>
                  <p>{product.dimensionText}</p>
                  <div className="description-images">
                    {product.dimensionImages.map((src, index) => (
                      <img key={index} src={src} alt={`Dimension ${index + 1}`} />
                    ))}
                  </div>
                </div>
              </>
            } */}

            {/* Data moved to its own tab for BIO-Med products */}
          </div>
        )}

        {/* Data tab content for BIO-Med products (separate section) */}
        {activeTab === 'data' && product.category === 'biomed' && product.thermalData && (
          <div className="data-section">
            <div className="data-description">
              <p>{product.thermalData.description}</p>
            </div>
            <div className="data-tables">
              <div className="data-table-wrap">
                <h4>{product.thermalData.title}</h4>
                <table className="data-table">
                  <thead>
                    <tr>
                      {product.thermalData.columns.map((col, idx) => (
                        <th key={idx}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {product.thermalData.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.temp}</td>
                        <td>{row.heatLoad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'specifications' && (
          <div className="specifications-panel">
            <div className="specifications-table">
              {product.specifications.map((spec, index) => (
                <div key={index} className="spec-row">
                  <div className="spec-name">{spec.name}</div>
                  <div className="spec-value">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="related-products-section">
            <h3>Recommended Products</h3>
            <div className="related-products-grid">
              {relatedProducts.map(related => (
                <Link key={related.id} to={`/items/${related.id}`} className="related-product-card">
                  <img src={related.image} alt={related.name} />
                  <div className="related-product-info">
                    <h4>{related.name}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="back-to-products">
          <Link to="/product" className="back-button"> Back to All Products</Link>
        </div>
      </div>

      {popupOpen && (
        <div className="form-popup-overlay" onClick={() => setPopupOpen(false)}>
          <div className="form-popup" onClick={e => e.stopPropagation()}>
            <button type="button" className="popup-close" onClick={() => setPopupOpen(false)}>×</button>
            <h2>Inquiry Form</h2>
            <form onSubmit={handleFormSubmit}>
              <label>
                Your Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <label>
                Your Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </label>
              <label>
                Choose Categories
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Consultancy">Consultancy</option>
                  <option value="Career">Career</option>
                  <option value="General Enquires">General Enquires</option>
                  <option value="Support">Support</option>
                  <option value="Complaint">Complaint</option>
                </select>
              </label>
              <label>
                Your Phone
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Your Description
                <textarea
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </label>
              <button type="submit" className="submit-button">Submit</button>
            </form>
          </div>
        </div>
      )}

      {/* Footer with improved loading handling */}
      <Suspense fallback={
        <div className="section-loading">
          <div className="loading-pulse"></div>
          <p>Loading footer...</p>
        </div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Items;
