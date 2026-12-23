import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import "./CTA.css";

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Background animation
    gsap.to(".cta-blob-1", {
      x: "10%",
      y: "5%",
      rotation: 15,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".cta-blob-2", {
      x: "-15%",
      y: "-10%",
      rotation: -20,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Content animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });

    tl.fromTo(
      titleRef.current,
      { 
        opacity: 0, 
        y: 30, 
        scale: 0.9 
      },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.8, 
        ease: "back.out(1.7)" 
      }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.4"
    )
    .fromTo(
      buttonRef.current,
      { opacity: 0, y: 20, scale: 0.8 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.7, 
        ease: "elastic.out(1, 0.5)" 
      },
      "-=0.3"
    );

    // Button hover animation
    buttonRef.current.addEventListener('mouseenter', () => {
      gsap.to(buttonRef.current, {
        scale: 1.05,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)"
      });
      
      // Pulse animation
      gsap.to(buttonRef.current, {
        boxShadow: "0 0 0 10px rgba(255,255,255,0)",
        repeat: 1,
        yoyo: true,
        duration: 1,
      });
    });

    buttonRef.current.addEventListener('mouseleave', () => {
      gsap.to(buttonRef.current, {
        scale: 1,
        duration: 0.3,
        boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)"
      });
    });

    return () => {
      // Cleanup event listeners
      buttonRef.current && buttonRef.current.removeEventListener('mouseenter', () => {});
      buttonRef.current && buttonRef.current.removeEventListener('mouseleave', () => {});
    };
  }, []);

  return (
    <div className="cta-container" ref={containerRef}>
      <div className="cta-background">
        <div className="cta-blob cta-blob-1"></div>
        <div className="cta-blob cta-blob-2"></div>
      </div>
      <div className="cta-content">
        <h2 className="cta-title" ref={titleRef}>Join Us On Our Journey</h2>
        <p className="cta-subtitle" ref={subtitleRef}>
          Be part of the next breakthrough in cryogenic technology. We're always looking for passionate minds to join our team.
        </p>        <Link to="/contact" className="cta-button" ref={buttonRef}>
          Get In Touch
        </Link>
      </div>
    </div>
  );
};

export default CTA;
