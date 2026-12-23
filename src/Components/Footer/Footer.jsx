import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'
import { FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section company-info">
            <h2>Flash Cryogenic</h2>
            <p>Specializing in advanced cryogenic solutions and technologies for industrial and scientific applications.</p>
          </div>          <div className="footer-section quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-section footer-contact-info">            <h3>Contact Us</h3>
            <p><a href="tel:+919723461794" aria-label="Phone"><FaPhone /> +91 97234 61794</a></p>
            <p><a href="mailto:contact@flashcryogenics.com" aria-label="Email"><FaEnvelope /> contact@flashcryogenics.com</a></p>            <p>
              <FaMapMarkerAlt />
              <a
                href="https://maps.google.com/?q=6004+SINE,+RBTIC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Location"
                className="footer-location-info"
              >
                6004 SINE, RBTIC building, IIT Bombay, Powai, Mumbai , 400076
              </a>
            </p><div className="social-icons">
              <a href="https://www.linkedin.com/company/106275081" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Flash Cryogenic. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default Footer
