import React, { useEffect, useState, useRef, Suspense, lazy } from "react";
import "./About.css";
import darshit from "../../assets/Team/darshit.png";
import Poyni from "../../assets/Team/Poyni.jpg";
import Milind from "../../assets/Team/Milind.jpg";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Lazy load components
const TeamCard = lazy(() => import("../../Ui/TeamCard/TeamCard"));
const Journey = lazy(() => import("../../Ui/Journey/Journey"));
const Achievements = lazy(() => import("../../Ui/Achievements/Achievements"));
// Directly import CTA wrapper to avoid lazy loading issues
import CTAWrapper from "../../Ui/CTAWrapper/CTAWrapper";
const Footer = lazy(() => import("../../Components/Footer/Footer"));

gsap.registerPlugin(ScrollTrigger);

function About() {
  // Add refs for animations
  const teamGridRef = useRef(null);
  const teamHeadingRef = useRef(null);
  // Add refs for vision section
  const visionSectionRef = useRef(null);
  const visionHeadingRef = useRef(null);
  // Add ref for hero section
  const heroRef = useRef(null);
  const heroContentRef = useRef(null);
  
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showTopBtn, setShowTopBtn] = useState(false);  const [heroLoaded, setHeroLoaded] = useState(false);
  
  // Improved high-quality images for the hero section
  const images = [
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(".hero-banner-image", {
        opacity: 0,
        duration: 1.5,
        onComplete: () => {
          setCurrentImage((prevImage) => (prevImage + 1) % images.length);
          gsap.fromTo(
            ".hero-banner-image",
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
          );
        },
      });
    }, 7000);
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    const tl = gsap.timeline();
    
    // Hero animations
    tl.fromTo(
      ".hero-banner-image",
      { opacity: 0, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
    );
    
    tl.fromTo(
      ".hero-overlay",
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power1.out" },
      "-=0.8"
    );
    
    tl.fromTo(
      ".hero-content-about",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=0.4"
    );
    
    tl.fromTo(
      ".hero-banner h1",
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.7"
    );
    
    tl.fromTo(
      ".hero-banner h3",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.6"
    );
    
    tl.fromTo(
      ".hero-scroll-indicator",
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: "power2.out" }
    );

    // Other animations remain the same
    gsap.utils.toArray(".card").forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "bottom 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);  useEffect(() => {
    if (selectedMember) {
      // Create a timeline for modal opening animation
      const modalTl = gsap.timeline();
      
      // First animate the backdrop with blur effect
      modalTl.fromTo(
        ".modal",
        { 
          backgroundColor: "rgba(0, 0, 0, 0)",
          backdropFilter: "blur(0px)"
        },
        { 
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          backdropFilter: "blur(5px)", 
          duration: 0.4, 
          ease: "power2.out" 
        }
      );
      
      // Then animate the modal content with a bounce effect
      modalTl.fromTo(
        ".modal-content",
        { 
          opacity: 0, 
          scale: 0.85, 
          y: 40 
        },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0, 
          duration: 0.6, 
          ease: "back.out(1.7)" 
        },
        "-=0.2" // Slight overlap
      );
      
      // Special animation for the profile image
      modalTl.fromTo(
        ".modal-info img",
        { 
          opacity: 0, 
          scale: 0.7,
          rotation: -5
        },
        { 
          opacity: 1, 
          scale: 1,
          rotation: 0,
          duration: 0.7, 
          ease: "elastic.out(1, 0.5)" 
        },
        "-=0.4"
      );
      
      // Stagger the details elements for a cascading effect
      modalTl.fromTo(
        ".modal-details h3",
        { 
          opacity: 0, 
          y: 20 
        },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          ease: "power3.out" 
        },
        "-=0.4"
      );
      
      modalTl.fromTo(
        ".modal-details .position",
        { 
          opacity: 0, 
          scale: 0.8 
        },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.4, 
          ease: "back.out(2)" 
        },
        "-=0.3"
      );
      
      modalTl.fromTo(
        ".modal-details .description",
        { 
          opacity: 0, 
          x: 30 
        },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.5, 
          ease: "power2.out" 
        },
        "-=0.2"
      );
      
      modalTl.fromTo(
        ".modal-details .join-date",
        { 
          opacity: 0, 
          y: 10 
        },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.4, 
          ease: "power2.out" 
        },
        "-=0.2"
      );
      
      // Lock the body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      // Allow scrolling when modal is closed
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedMember]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains("modal")) {
        closeModal();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // Removed slider effect for company icons

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCardClick = (member) => {
    setSelectedMember(member);
  };  const closeModal = () => {
    // Create a timeline for modal closing animation
    const closeModalTl = gsap.timeline({
      onComplete: () => setSelectedMember(null)
    });
    
    // Animate modal elements in reverse
    closeModalTl.to(".modal-details .join-date", {
      opacity: 0,
      y: 10,
      duration: 0.2,
      ease: "power2.in"
    });
    
    closeModalTl.to(".modal-details .description", {
      opacity: 0,
      x: 30,
      duration: 0.2,
      ease: "power2.in"
    }, "-=0.1");
    
    closeModalTl.to(".modal-details .position", {
      opacity: 0,
      scale: 0.8,
      duration: 0.2,
      ease: "power1.in"
    }, "-=0.1");
    
    closeModalTl.to(".modal-details h3", {
      opacity: 0,
      y: -20,
      duration: 0.2,
      ease: "power1.in"
    }, "-=0.15");
    
    closeModalTl.to(".modal-info img", {
      opacity: 0,
      scale: 0.8,
      rotation: 5,
      duration: 0.3,
      ease: "power2.in"
    }, "-=0.25");
    
    closeModalTl.to(".modal-content", {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.3,
      ease: "power3.in"
    }, "-=0.2");
    
    closeModalTl.to(".modal", {
      backgroundColor: "rgba(0, 0, 0, 0)",
      backdropFilter: "blur(0px)",
      duration: 0.3,
      ease: "power1.in"
    }, "-=0.2");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTeam = () => {
    const teamSection = document.querySelector('.ourteam');
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  useEffect(() => {
    // Do a clean-up of any existing scroll triggers to avoid conflicts
    const cleanup = () => {
      const allTriggers = ScrollTrigger.getAll();
      allTriggers.forEach(trigger => trigger.kill());
    };

    // Wait for DOM to be fully loaded
    const timer = setTimeout(() => {
      // Animation for team section heading
      if (teamHeadingRef.current) {
        gsap.fromTo(
          teamHeadingRef.current,
          { opacity: 0, y: -30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1, 
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: teamHeadingRef.current,
              start: "top bottom-=100",
              toggleActions: "play none none none"
            }
          }
        );

        // Animate the decorative line after the heading
        const headingAfter = teamHeadingRef.current.querySelector('::after');
        if (headingAfter) {
          gsap.fromTo(
            headingAfter,
            { width: 0 },
            { 
              width: '80px', 
              duration: 0.8,
              delay: 0.3,
              ease: "power2.out",
              scrollTrigger: {
                trigger: teamHeadingRef.current,
                start: "top bottom-=100",
                toggleActions: "play none none none"
              }
            }
          );
        }
      }
      
      // TeamCard component now handles its own animations
      // Just ensure the parent container is visible
      if (teamGridRef.current) {
        gsap.fromTo(
          teamGridRef.current,
          { opacity: 0.8 },
          { 
            opacity: 1, 
            duration: 0.4,
            scrollTrigger: {
              trigger: teamGridRef.current,
              start: "top bottom",
              toggleActions: "play none none none"
            }
          }
        );
      }
      
    }, 500); // Delay to ensure DOM is fully loaded
    
    return () => {
      clearTimeout(timer);
      cleanup();
    };
  }, []);

  useEffect(() => {
    // Function to initialize vision section animations
    const initVisionSection = () => {
      if (!visionSectionRef.current || !visionHeadingRef.current) {
        console.log("Vision section refs not available yet, retrying...");
        return;
      }
      
      console.log("Initializing vision section animations");
      // Create a timeline for vision section animations
      const visionTl = gsap.timeline({
        scrollTrigger: {
          trigger: visionSectionRef.current,
          start: "top 70%",
          once: true, // Only trigger once to prevent multiple animations
          markers: false, // Set to true for debugging
        }
      });
        // Direct method to ensure our elements show even if animations fail
      const ensureElementsVisible = () => {
        // Make vision heading visible
        if (visionHeadingRef.current) {
          visionHeadingRef.current.style.opacity = 1;
          visionHeadingRef.current.style.transform = 'translateY(0)';
        }
        
        // Make heading line visible
        const headingLine = document.querySelector('.vision-heading-line');
        if (headingLine) {
          headingLine.style.width = '80px';
        }
        
        // Make all co-founder messages visible
        document.querySelectorAll('.co-founder-message').forEach(message => {
          message.style.opacity = 1;
          message.style.transform = 'translateY(0)';
          
          // Make all child elements visible
          message.querySelectorAll('.co-founder-image img, h3, .position, blockquote').forEach(el => {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0) scale(1)';
          });
        });
      };
      
      // Set a safety timeout to make elements visible even if animations fail
      const safetyTimeout = setTimeout(ensureElementsVisible, 3000);

      try {
        // Animate the heading
        visionTl.fromTo(
          visionHeadingRef.current,
          { 
            opacity: 0, 
            y: -30 
          },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: "back.out(1.7)"
          }
        );
        
        // Animate the heading line
        const headingLine = document.querySelector('.vision-heading-line');
        if (headingLine) {
          visionTl.fromTo(
            headingLine,
            { width: 0 },
            { 
              width: '80px', 
              duration: 0.6, 
              ease: "power2.out" 
            },
            "-=0.4" // Overlap with previous animation
          );
        }
        
        // Select all co-founder messages
        const coFounderMessages = document.querySelectorAll('.co-founder-message');
        
        if (coFounderMessages.length > 0) {
          // Add each co-founder message to the animation timeline
          coFounderMessages.forEach((message, index) => {
            // Then animate them
            visionTl.to(
              message,
              { 
                opacity: 1, 
                y: 0,
                duration: 0.8, 
                ease: "power3.out" 
              },
              index === 0 ? "-=0.2" : "-=0.5" // Slight overlap
            );
            
            // Get the profile image and content elements
            const profileImg = message.querySelector('.co-founder-image img');
            const content = message.querySelector('.co-founder-content');
            
            if (profileImg) {
              visionTl.to(
                profileImg,
                { 
                  opacity: 1, 
                  scale: 1,
                  duration: 0.8, 
                  ease: "back.out(1.7)" 
                },
                "-=0.6"
              );
            }
            
            if (content) {
              // Stagger the content elements
              const contentElements = content.querySelectorAll('h3, .position, blockquote');
              if (contentElements.length > 0) {
                visionTl.to(
                  contentElements,
                  { 
                    opacity: 1, 
                    y: 0,
                    duration: 0.5, 
                    stagger: 0.1,
                    ease: "power2.out" 
                  },
                  "-=0.7"
                );
              }
            }
          });
        }
        
        // Clear the safety timeout if animations completed successfully
        visionTl.eventCallback("onComplete", () => {
          clearTimeout(safetyTimeout);
        });
      } catch (error) {
        console.error("Error in vision section animations:", error);
        ensureElementsVisible();
      }
    };    // Initialize the vision section with a small delay to ensure DOM is ready
    let attempts = 0;
    const maxAttempts = 5;
    
    const tryInitVision = () => {
      if (attempts < maxAttempts) {
        if (document.querySelector('.vision-section') && 
            document.querySelector('.vision-heading') && 
            document.querySelectorAll('.co-founder-message').length > 0) {
          console.log(`Vision section found on attempt ${attempts + 1}, initializing...`);
          initVisionSection();
        } else {
          console.log(`Vision section not ready yet (attempt ${attempts + 1}/${maxAttempts}), retrying...`);
          attempts++;
          setTimeout(tryInitVision, 500);
        }
      } else {
        console.log("Max attempts reached, trying one last time with what we have");
        initVisionSection();
      }
    };
    
    // Start the initialization process
    setTimeout(tryInitVision, 300);
    
    return () => {
      attempts = maxAttempts; // Stop any pending retries on unmount
    };
  }, []);
  // Add a useEffect specifically for the CTA component to ensure it's properly initialized
  useEffect(() => {
    // Create a short timeout to ensure the CTA component has been rendered to the DOM
    const ctaTimeout = setTimeout(() => {
      // Try different selector variations that might be used in the CTA component
      const ctaSelectors = ['.cta-section', '.cta', '.cta-container', '#cta'];
      
      let ctaElement = null;
      for (const selector of ctaSelectors) {
        const element = document.querySelector(selector);
        if (element) {
          ctaElement = element;
          console.log(`CTA component found with selector: ${selector}`);
          break;
        }
      }
      
      if (ctaElement) {
        // Force any needed display styles to ensure the component is visible
        ctaElement.style.display = 'block';
        ctaElement.style.opacity = '1';
        
        // Force GSAP to refresh the element's position
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      } else {
        console.warn('CTA component not found in the DOM with any known selector');
        
        // Last resort approach - search for any CTA-related elements
        const allElements = document.querySelectorAll('div');
        allElements.forEach(el => {
          if (el.className && typeof el.className === 'string' && 
              (el.className.toLowerCase().includes('cta') || el.id?.toLowerCase().includes('cta'))) {
            console.log('Found potential CTA element:', el);
            el.style.display = 'block';
            el.style.opacity = '1';
          }
        });
      }
    }, 1000); // Increased timeout to give more time for rendering

    return () => clearTimeout(ctaTimeout);
  }, []);

  return (
    <>
      <div className="about">
        <div className="about-hero" ref={heroRef}>
          <img
            className="hero-banner-image"
            src={images[currentImage]}
            alt="Hero Banner"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 0,
            }}
            onLoad={() => setHeroLoaded(true)}
          />
          <div className="hero-overlay"></div>
          <div className="hero-banner" ref={heroContentRef}>
            <div className="hero-content-about">
              <h1>Innovative Minds at Work</h1>
              <h3>Driving Excellence Through Collaboration</h3>
            </div>
            <div className="hero-scroll-indicator" onClick={scrollToTeam}>
              <div className="scroll-dot"></div>
            </div>
          </div>
        </div>        <div className="ourteam">
          <div className="team-grid" ref={teamGridRef}>
            <h1 className="team-heading" style={{ gridArea: "title" }} ref={teamHeadingRef}>
              OUR TEAM
            </h1>            <Suspense fallback={<div className="loading-card">Loading...</div>}>              <TeamCard
                id="card1"
                photo={darshit}
                name="Dr. Darshit Pamar"
                position="CTO & Founder"
                linkedinUrl="https://www.linkedin.com/in/dr-darshit-parmar-61b710115/"
                index={0}
                onClick={() =>
                  handleCardClick({
                    name: "Dr. Darshit Pamar",
                    position: "CTO & Founder",
                    photo: darshit,
                    description:
                      "Spearheading our technological innovation and R&D initiatives. With a PhD in Cryogenics, Dr. Pamar leads the development of our cutting-edge cryogenic solutions and research partnerships.",
                    joinDate: "January 2020",
                  })
                }
              />              <TeamCard
                id="card2"
                photo={Milind}
                name="Dr. Milind Atrey"
                position="Mentor & Founder"
                linkedinUrl="https://www.linkedin.com/in/milind-atrey-622ab513/"
                index={1}
                onClick={() =>
                  handleCardClick({
                    name: "Dr. Milind Atrey",
                    position: "Mentor & Founder",
                    photo: Milind,
                    description: "Providing strategic guidance and deep industry expertise. With extensive experience in cryogenic research, Dr. Milind Atrey offers critical insights that shape our R&D roadmap and technological advancements.",
                    joinDate: "February 2019",
                  })
                }
              />              <TeamCard
                id="card3"
                photo={Poyni}
                name="Poyni Bhatt"
                position="Advisor"
                linkedinUrl="https://www.linkedin.com/in/poyni-bhatt-972b932/"
                index={2}
                onClick={() =>
                  handleCardClick({
                    name: "Poyni Bhatt",
                    position: "Advisor",
                    photo: Poyni,
                    description: "Providing expert guidance on strategic decisions and industry trends. With extensive experience in the cryogenic sector, Poyni offers valuable insights that help shape our long-term vision and market positioning.",
                    joinDate: "June 2015",
                  })
                }
              />
            </Suspense>
          </div>
        </div>
          {/* Vision Section */}
        <div className="vision-section" ref={visionSectionRef}>
          <div className="vision-content-wrapper">
            <h2 className="vision-heading" ref={visionHeadingRef} style={{ opacity: 0 }}>Our Vision</h2>
            <div className="vision-heading-line" style={{ width: 0 }}></div>
            <div className="vision-container">              <div className="co-founder-message" style={{ opacity: 0 }}>
                <div className="co-founder-image">
                  <img src={darshit} alt="Darshit - Co-founder" style={{ opacity: 0 }} />
                </div>
                <div className="co-founder-content">
                  <h3 style={{ opacity: 0 }}>Darshit Pamar</h3>
                  <p className="position" style={{ opacity: 0 }}>Co-founder & CEO</p>
                  <blockquote style={{ opacity: 0 }}>
                    "At Flash Cryogenic, we believe in pushing the boundaries of what's possible. Our vision is to revolutionize the industry through innovative solutions that address the world's most pressing challenges. We're committed to excellence in every aspect of our work, creating sustainable technologies that make a real difference."
                  </blockquote>
                </div>
              </div>
              
              <div className="co-founder-message reverse" style={{ opacity: 0 }}>                <div className="co-founder-image">
                  <img src={Milind} alt="Milind Atrey - Co-founder" style={{ opacity: 0 }} />
                </div>
                <div className="co-founder-content">
                  <h3 style={{ opacity: 0 }}>Milind Atrey</h3>
                  <p className="position" style={{ opacity: 0 }}>Co-founder</p>
                  <blockquote style={{ opacity: 0 }}>
                    "Innovation is at the heart of everything we do. We're building a future where our technologies enable breakthroughs across multiple industries. By combining cutting-edge research with practical applications, we're creating solutions that are not just theoretical but transformative in real-world settings."
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showTopBtn && (
        <button className="go-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}      {selectedMember && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal} title="Close">×</span>
            <div className="modal-info">
              <img
                src={selectedMember.photo}
                alt={`${selectedMember.name}`}
                loading="eager"
              />
              <div className="modal-details">
                <h3>{selectedMember.name}</h3>
                <p className="position">{selectedMember.position}</p>
                <p className="description">"{selectedMember.description}"</p>
                <p className="join-date">Team member since {selectedMember.joinDate}</p>
              </div>
            </div>
          </div>
        </div>
      )}      <Suspense fallback={<div className="section-loading">Loading journey...</div>}>
        <Journey/>
      </Suspense>
      
      <Suspense fallback={<div className="section-loading">Loading achievements...</div>}>
        <Achievements/>
      </Suspense>
      
      {/* Footer with improved loading handling */}
      <Suspense fallback={
        <div className="section-loading">
          <div className="loading-pulse"></div>
          <p>Loading footer...</p>
        </div>}>
        <Footer />
      </Suspense>
    </>
  );
}

export default About;

