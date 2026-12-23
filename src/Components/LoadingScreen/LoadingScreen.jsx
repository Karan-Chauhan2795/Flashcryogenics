import React, { useEffect } from 'react';
import './LoadingScreen.css';
import { gsap } from 'gsap';

function LoadingScreen({ message = "Loading content..." }) {
  useEffect(() => {
    // Create a simple fade-in animation
    gsap.fromTo('.loading-container', 
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
    
    // Simple pulse animation for the loading dots
    const tl = gsap.timeline({ repeat: -1 });
    tl.to('.loading-dot', {
      opacity: 0.5,
      scale: 0.8,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power1.inOut'
    });
    
    tl.to('.loading-dot', {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power1.inOut'
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="loading-screen">
      <div className="loading-container">
        <div className="loading-title">Please Wait</div>
        <div className="loading-dots">
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
        </div>
        <div className="loading-message">{message}</div>
      </div>
    </div>
  );
}

export default LoadingScreen;
