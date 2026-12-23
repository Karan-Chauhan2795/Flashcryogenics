import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaTrophy, FaMoneyBillAlt, FaMedal, FaLightbulb, FaHandshake, FaAward } from "react-icons/fa";
import "./Achievements.css";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: <FaMoneyBillAlt />,
    title: "Nidhi Prayas Grant",
    description: "Received prestigious funding to support our innovative research and development efforts."
  },
  {
    icon: <FaTrophy />,
    title: "IoE Grant",
    description: "Awarded the Institution of Eminence grant recognizing our technological advancements."
  },
  {
    icon: <FaAward />,
    title: "BIRAC Grant",
    description: "Received prestigious funding to support our innovative research and development efforts."
  },
  {
    icon: <FaMedal />,
    title: "Research Excellence",
    description: "Acknowledged for breakthrough discoveries in cryogenic technologies at IIT Bombay."
  },
  {
    icon: <FaLightbulb />,
    title: "Innovation Award",
    description: "Recognized for developing novel solutions addressing critical challenges in the industry."
  },
  {
    icon: <FaHandshake />,
    title: "Industry Partnerships",
    description: "Established strategic collaborations with leading companies in the field."
  }
];

const Achievements = () => {
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    // Main container animation
    gsap.fromTo(
      ".section-title",
      { opacity: 0, y: -30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".achievements-container",
          start: "top 70%",
        },
      }
    );

    // Staggered animation for each card
    cardsRef.current.forEach((card, index) => {
      // Alternate the direction of entry based on index
      const xValue = index % 2 === 0 ? -100 : 100;
      
      gsap.fromTo(
        card,
        { 
          opacity: 0, 
          x: xValue, 
          y: 30 
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
        }
      );
    });

    // Set up hover animations
    cardsRef.current.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card.querySelector('.achievement-icon'), {
          color: '#0056b3',
          fontSize: '3rem',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.achievement-icon'), {
          color: '#007bff',
          fontSize: '2.5rem',
        });
      });
    });

    return () => {
      // Cleanup event listeners
      cardsRef.current.forEach(card => {
        card.removeEventListener('mouseenter', () => {});
        card.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

  return (
    <div className="achievements-container">
      <h2 className="section-title">Our Achievements</h2>
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <div
            className="achievement-card"
            key={index}
            ref={addToRefs}
          >
            <div className="achievement-icon">{item.icon}</div>
            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-description">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
