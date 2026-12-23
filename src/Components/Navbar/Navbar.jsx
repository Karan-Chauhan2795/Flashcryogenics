import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/newlogo.png';

gsap.registerPlugin(useGSAP);

function Navbar() {
  const [prevScrollPos, setPrevScrollPos] = useState(window.pageYOffset);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const handleScroll = () => {
    const currentScrollPos = window.pageYOffset;
    setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
    setScrolled(currentScrollPos > 50);
    setPrevScrollPos(currentScrollPos);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos, visible]);

  // Initial animation effect
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(".navbar", { 
      opacity: 0, 
      y: -70,
      duration: 1.0,
      ease: "power3.out"
    }, { 
      opacity: 1, 
      y: 0 
    });
    
    tl.fromTo(".logo", { 
      opacity: 0, 
      x: -30,
      duration: 0.8,
      ease: "back.out(1.7)" 
    }, { 
      opacity: 1, 
      x: 0 
    });
    
    tl.fromTo("nav ul li", { 
      opacity: 0, 
      y: -20,
      duration: 0.6,
    }, { 
      opacity: 1, 
      y: 0, 
      stagger: 0.15 
    });
  }, []);

  // Check if a path is active
  const isActive = (path) => {
    if (path === '/') {
      // Home is active on "/" or on any solution detail pages (/solutions/*)
      return location.pathname === '/' || location.pathname.startsWith('/solutions/');
    } else if (path === '/product') {
      // Products is active on "/product" or on any items detail pages (/items/*)
      return location.pathname === '/product' || location.pathname.startsWith('/items/');
    }
    return location.pathname === path;
  };

  return (
    <>
      <div className={`navbar ${visible ? '' : 'hidden'} ${scrolled ? 'scrolled' : 'transparent'} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="Flash Cryogenic" className="logo-img" />
          </Link>
        </div>
        
        <div className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <nav className={menuOpen ? 'open' : ''}>
          <ul>
            <li>
              <Link 
                to="/" 
                className={isActive('/') ? 'active' : ''} 
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/product" 
                className={isActive('/product') ? 'active' : ''} 
                onClick={closeMenu}
              >
                Products
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={isActive('/about') ? 'active' : ''} 
                onClick={closeMenu}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={isActive('/contact') ? 'active' : ''} 
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>
            
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Navbar
