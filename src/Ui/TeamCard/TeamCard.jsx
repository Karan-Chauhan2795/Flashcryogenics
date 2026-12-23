import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import './TeamCard.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// TeamCard component with enhanced animations
const TeamCard = ({ id, photo, name, position, linkedinUrl, onClick, index }) => {
  const cardRef = useRef(null);
  useEffect(() => {
    // Add null check to prevent the error
    if (cardRef.current) {
      // Create hover effect using GSAP
      const card = cardRef.current;
      
      // Make sure card is visible initially with default styles
      gsap.set(card, { 
        opacity: 1,
        y: 0,
        clearProps: "all" 
      });
      
      const handleMouseEnter = () => {
        gsap.to(card, { 
          y: -10, 
          scale: 1.05,
          boxShadow: '0 15px 30px rgba(0,0,0,0.2)', 
          duration: 0.3,
          ease: 'power2.out'
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(card, { 
          y: 0, 
          scale: 1,
          boxShadow: '0 4px 8px rgba(122,122,122,0.1)', 
          duration: 0.3,
          ease: 'power2.out'
        });
      };

      // Setup entrance animation but don't initially hide the card
      // This way if GSAP fails, the card is still visible
      try {
        // Create entrance animation with ScrollTrigger
        ScrollTrigger.create({
          trigger: card,
          start: 'top bottom-=50',
          onEnter: () => {
            gsap.fromTo(card, 
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                delay: index ? index * 0.1 : 0, // Staggered entrance if index is provided
                ease: 'power3.out'
              }
            );
          },
          once: true // Only trigger animation once
        });
      } catch (error) {
        console.error('GSAP animation error:', error);
        // Ensure card is visible even if animation fails
        gsap.set(card, { opacity: 1, y: 0 });
      }

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      // Clean up function
      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
        
        // Clean up ScrollTrigger instance
        try {
          ScrollTrigger.getAll().forEach(trigger => {
            if (trigger.vars.trigger === card) {
              trigger.kill();
            }
          });
        } catch (error) {
          console.error('GSAP cleanup error:', error);
        }
      };
    }
  }, [index]);

  return (
    <div 
      id={id} 
      className="team-card" // Changed class name to match CSS
      onClick={onClick} 
      ref={cardRef}
      role="button" 
      aria-label={`View details for ${name}, ${position}`}
      tabIndex="0"
    >
      <div className="team-card-image">
        <img src={photo} alt={`${name}`} loading="lazy" />
      </div>
      <div className="team-card-content">
        <div className="name-container">
          <h3 className="team-member-name">{name}</h3>
          {linkedinUrl && (
            <a 
              href={linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="linkedin-icon"
              onClick={(e) => e.stopPropagation()}
              title={`Visit ${name}'s LinkedIn profile`}
            >
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          )}
        </div>
        <p className="team-member-position">{position}</p>
      </div>
    </div>
  );
};

export default TeamCard;