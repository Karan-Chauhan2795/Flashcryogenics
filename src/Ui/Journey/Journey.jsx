import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Journey.css";
gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { 
    year: "2009", 
    text: "Research on MRJT started at IIT Bombay", 
    description: "At IIT Bombay, Prof. Milind Atrey began research on the Mixed Refrigerant Joule-Thomson (MRJT) system, a cooling technology leveraging conventional air conditioning components to achieve cryogenic temperatures. This innovative approach aimed to enhance efficiency and accessibility in refrigeration, tapping into advanced thermodynamic principles to push the boundaries of low-temperature applications in scientific and industrial fields."
  },
  { 
    year: "July 2015", 
    text: "Darshit Joined IITB", 
    description: "Darshit, a mechanical engineering graduate, enrolled at IIT Bombay as a master's student. Joining one of India's premier institutions, he aimed to deepen his expertise in the field. His admission marked the beginning of an academic journey focused on advancing his skills and contributing to innovative research in thermal engineering at IIT Bombay."
  },
  { 
    year: "Jan 2016", 
    text: "Darshit Started working on MRJT", 
    description: "Darshit began working on the Mixed Refrigerant Joule-Thomson (MRJT) system at IIT Bombay. Captivated by the technology's potential, he grew passionate about its applications in cryogenic cooling. This enthusiasm led him to expand his academic pursuits, converting his master's program into a dual-degree, combining master's and doctoral studies to further explore and innovate within this cutting-edge field of mechanical engineering."
  },
  { 
    year: "Dec 2022", 
    text: "Darshit submitted thesis", 
    description: "Darshit submitted his thesis at IIT Bombay, culminating years of dedicated research on the Mixed Refrigerant Joule-Thomson (MRJT) system. He successfully addressed the technology's remaining challenges, piecing together critical innovations to enable cryogenic cooling with conventional components. His work propelled MRJT to a stage ripe for commercialization, marking a significant milestone in refrigeration technology and paving the way for its practical application in industrial and scientific domains."
  },
  { 
    year: "Sept 2023", 
    text: "Received Nidhi Prayas and IoE grants", 
    description: "Darshit received the Nidhi Prayas and IoE grants to advance his work on the MRJT technology. The funding was allocated to develop two prototypes targeting -80 °C cooling applications. This financial support aimed to transform his research into tangible solutions, enabling the creation of efficient, cryogenic systems using conventional components, and bringing the technology closer to real-world implementation in scientific and industrial settings."
  },
  { 
    year: "Dec 2024", 
    text: "Two prototypes ready", 
    description: "Darshit completed two prototypes for the MRJT system: an immersion cooler and an upright freezer. Developed with Nidhi Prayas and IoE grant funding, these units showcased the technology's ability to achieve -80 °C cooling using conventional components. This milestone highlighted the practical potential of his research, advancing cryogenic solutions for diverse applications in scientific and commercial fields. By this time the team also had a name, Flash Cryogenics."
  },
  { 
    year: "Jan 2025", 
    text: "Team expansion", 
    description: "Flash Cryogenics team was expanded, recruiting individuals passionate about entrepreneurship to join them. This strategic addition aimed to bolster the transition of the -80 °C cooling prototypes—an immersion cooler and upright freezer—toward commercialization, blending technical expertise with innovative business acumen to drive the technology's market readiness."
  },
];

const Journey = () => {
  const timelineRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    // Window resize event handler
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Clean up function
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Empty dependency array ensures this runs once

  useEffect(() => {
    // Clean up any existing ScrollTrigger instances
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    
    const items = gsap.utils.toArray(".timeline-item");

    // Create a main timeline with earlier start position
    const mainTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".timeline",
        start: "top 85%", // Changed from 70% to 85% to start earlier
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      }
    });

    // Animate the title with slightly faster animation
    mainTimeline.fromTo(
      ".timeline-title",
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" } // Reduced duration from 0.8 to 0.6
    );
    
    // Create animations for each timeline item with earlier triggers
    items.forEach((item, index) => {
      // Initial position animation with earlier start
      gsap.fromTo(
        item,
        { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7, // Slightly faster animation
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%", // Changed from 70% to 85% to start earlier
            toggleActions: "play none none reverse",
          },
        }
      );
      
      // Create separate animation for when item is in center of viewport (adjusted position)
      ScrollTrigger.create({
        trigger: item,
        start: "top 65%", // Changed from "top center" to "top 65%" for earlier highlight
        end: "bottom 40%", // Changed from "bottom center" to "bottom 40%" for longer visible duration
        onEnter: () => highlightItem(index),
        onEnterBack: () => highlightItem(index),
        onLeave: () => resetItem(index),
        onLeaveBack: () => resetItem(index),
      });
    });

    // IMPROVED: Animate the timeline line growing with better scroll synchronization
    gsap.fromTo(
      ".timeline-line",
      { height: "0%" },
      {
        height: "100%",
        ease: "none", // Linear animation for smoother growth
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 90%", // Start earlier
          end: "bottom 20%", // End when timeline is almost out of view
          scrub: 1.2, // Increased value for smoother animation that follows scroll more naturally
          invalidateOnRefresh: true, // Recalculate on window resize
        },
      }
    );
    
    // Function to highlight the current item - slightly faster transitions
    function highlightItem(index) {
      // Fade other items
      items.forEach((item, i) => {
        if (i !== index) {
          gsap.to(item, { opacity: 0.3, scale: 0.95, duration: 0.4 }); // Faster transition (0.4 instead of 0.5)
        } else {
          gsap.to(item, { opacity: 1, scale: 1.05, duration: 0.4 }); // Faster transition
          
          // Highlight content box
          gsap.to(item.querySelector(".timeline-content"), {
            boxShadow: "0 15px 35px rgba(0, 123, 255, 0.2)",
            borderColor: "rgba(0, 123, 255, 0.5)",
            duration: 0.4 // Faster transition
          });
          
          // Highlight year text
          gsap.to(item.querySelector(".timeline-year"), {
            color: "#ff4500",
            scale: 1.05,
            duration: 0.4 // Faster transition
          });
        }
      });
    }
    
    // Function to reset item to normal state - kept the same
    function resetItem(index) {
      items.forEach((item, i) => {
        if (i === index) {
          gsap.to(item.querySelector(".timeline-content"), {
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
            borderColor: "rgba(0, 123, 255, 0.1)",
            duration: 0.5
          });
          
          gsap.to(item.querySelector(".timeline-year"), {
            color: "#007bff",
            scale: 1,
            duration: 0.5
          });
        }
      });
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="timeline-container">
      <h2 className="timeline-title">Our Journey</h2>
      <div className="timeline" ref={timelineRef}>
        <div className="timeline-line"></div>
        {milestones.map((event, index) => (
          <div
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            key={index}
          >
            <div className="timeline-content">
              <span className="timeline-year">{event.year}</span>
              <h3 className="timeline-text">{event.text}</h3>
              {windowWidth >= 1062 && (
                <p className="timeline-description">{event.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Journey;

