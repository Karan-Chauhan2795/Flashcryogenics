import React, { useEffect, useRef, useState, Suspense, lazy } from 'react';
import './Contact.css';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LoadingScreen from '../../Components/LoadingScreen/LoadingScreen';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faChartLine, faTools, faHeadset } from '@fortawesome/free-solid-svg-icons';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

// Lazy load components
const Footer = lazy(() => import('../../Components/Footer/Footer'));
const CTA = lazy(() => import('../../Ui/CTA/CTA'));

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const [formStatus, setFormStatus] = useState('');
  const formRef = useRef(null);
  const mapRef = useRef(null);
  const contactHeaderRef = useRef(null);
  const contactInfoRef = useRef(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Show loading state
    setFormStatus('loading');
    
    // Get the form element
    const form = e.target;
    
    // Create FormData object
    const formDataObj = new FormData(form);
    
    // Submit the form using fetch
    fetch(form.action, {
      method: form.method,
      body: formDataObj,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        console.log('Form submitted successfully');
        setFormStatus('success');
        
        // Reset form after submission
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        
        // Reset status after 3 seconds
        setTimeout(() => setFormStatus(''), 3000);
      } else {
        throw new Error('Form submission failed');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      setFormStatus('error');
      
      // Reset status after 3 seconds
      setTimeout(() => setFormStatus(''), 3000);
    });
  };

  useEffect(() => {
    // Initial animations when component mounts
    const tl = gsap.timeline();

    // Header animation
    tl.fromTo(
      contactHeaderRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Contact info container animation
    gsap.fromTo(
      contactInfoRef.current,
      { opacity: 0, x: -50 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: contactInfoRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      }
    );

    // Form fields animation
    gsap.utils.toArray('.form-group').forEach((field, index) => {
      gsap.fromTo(
        field,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          delay: 0.1 * index,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            end: "bottom 60%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Map animation
    gsap.fromTo(
      mapRef.current,
      { opacity: 0, scale: 0.9 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: mapRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none none"
        }
      }
    );

    // Clean up scroll triggers on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content" ref={contactHeaderRef}>
          <h1>Get In Touch</h1>
          <h3>We'd love to hear from you</h3>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-container">
        <div className="contact-grid">
          {/* Contact Benefits */}
          <div className="contact-form-container" ref={formRef}>            <h2>Send Us a Message</h2>
            <form className="contact-form" action="https://formsubmit.co/contact@flashcryogenics.com" method="POST" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required 
                    placeholder="johndoe@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9876543210" 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleInputChange}
                    required 
                    placeholder="How can we help you?" 
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    value={formData.message}
                    onChange={handleInputChange}
                    required 
                    placeholder="Please describe how we can assist you..."
                  ></textarea>
                </div>

                <div className="form-group full-width">
                  <button 
                    type="submit" 
                    className={`submit-button ${formStatus}`}
                    disabled={formStatus === 'loading'}
                  >
                    {formStatus === 'loading' ? 'Sending...' : 
                     formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="contact-info" ref={contactInfoRef}>
            <h2>Why Reach Out To Us</h2>
            <p>Connect with our team and discover how Flash Cryogenic can transform your business with cutting-edge cryogenic solutions.</p>
              <div className="info-item">
              <div className="info-icon">
                <FontAwesomeIcon icon={faLightbulb} />
              </div>
              <div className="info-content">
                <h3>Expert Consultation</h3>
                <p>Get personalized advice from our industry experts who will analyze your specific needs and recommend the best cryogenic solutions.</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FontAwesomeIcon icon={faChartLine} />
              </div>
              <div className="info-content">
                <h3>Efficiency Improvements</h3>
                <p>Learn how our advanced systems can reduce operational costs by up to 30% while increasing production efficiency.</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <FontAwesomeIcon icon={faTools} />
              </div>
              <div className="info-content">
                <h3>Custom Solutions</h3>
                <p>Receive tailored cryogenic equipment designs that perfectly match your specific industry requirements and facility constraints.</p>
              </div>
            </div>              <div className="info-item">
              <div className="info-icon">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <div className="info-content">
                <h3>Ongoing Support</h3>
                <p>Join our network of satisfied clients who enjoy 24/7 technical support, regular maintenance, and continuous system optimization.</p>
                <p><a href="tel:+919723461794">+91 97234 61794</a></p>
                <p><a href="mailto:contact@flashcryogenics.com">contact@flashcryogenics.com</a></p>
              </div>
            </div><div className="social-links">
              <h3>Connect With Us</h3>
              <div className="social-icons">
                <a href="https://www.linkedin.com/company/106275081" target="_blank" rel="noopener noreferrer" className="social-icon">LinkedIn<FontAwesomeIcon icon={faLinkedinIn} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          
        </div>

        {/* Map Section */}
        <div className="map-section" ref={mapRef}>
          <h2>Find Us</h2>
          <div className="map-container">
            <iframe src="https://www.google.com/maps/embed?pb=!1m19!1m12!1m3!1d120587.78499249164!2d72.8727552!3d19.1791104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m4!3e6!4m0!4m1!2sSINE%20co-working%20space%2C%20RBTIC%20building%2C%20IIT%20Campus%2C%20IIT%20Bombay%2C%20Powai%2C%20Mumbai-400076!5e0!3m2!1sen!2sin!4v1747041158598!5m2!1sen!2sin"
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Flash Cryogenic location map"
            ></iframe>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Suspense fallback={<div className="section-loading">Loading footer...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Contact;
