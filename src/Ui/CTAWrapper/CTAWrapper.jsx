import React, { useEffect, useRef } from 'react';
import CTA from '../CTA/CTA';

const CTAWrapper = () => {
  const ctaRef = useRef(null);
  
  useEffect(() => {
    // Ensure the CTA is visible
    if (ctaRef.current) {
      ctaRef.current.style.display = 'block';
      ctaRef.current.style.opacity = '1';
      console.log('CTA mounted successfully in wrapper');
    }
  }, []);
  
  return (
    <div className="cta-wrapper" ref={ctaRef}>
      <CTA />
    </div>
  );
};

export default CTAWrapper;