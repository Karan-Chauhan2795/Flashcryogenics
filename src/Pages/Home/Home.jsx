import React, { useEffect, useRef, Suspense, lazy, useState } from 'react';
import { ChevronDown, Droplets, Gauge, Leaf } from 'lucide-react';
import './Home.css';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dst from "../../assets/backendby/dst.png";
import iitb from "../../assets/backendby/iitb.png";
import sine from "../../assets/backendby/sine.png";
import birac from "../../assets/backendby/birac.png";
import spotlightSolutions from '../../data/spotlightSolutions';

// Lazy load components with preloading
const Footer = lazy(() => {
  // Simulate component preloading
  const preloadComponent = import('../../Components/Footer/Footer');
  return preloadComponent;
});

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function Home() {
  // Create refs for animation
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const servicesRef = useRef(null);
  const statsSectionRef = useRef(null);
  const spotlightRef = useRef(null);

  // Add refs for stat counters
  const statCountersRef = useRef([]);

  // Add state for selected team member
  const [selectedMember, setSelectedMember] = useState(null);
  const companyIcons = [
    { icon: iitb, name: "IIT Bombay", url: "https://www.iitb.ac.in/" },
    { icon: sine, name: "SINE IIT Bombay", url: "https://www.sineiitb.org/" },
    { icon: dst, name: "Department of Science and Technology", url: "https://dst.gov.in/" },
    { icon: birac, name: "BIRAC", url: "https://birac.nic.in/" }
  ];
  const whyFlashCards = [
    {
      title: "Precision",
      description: "Exacting temperature control for critical applications",
      icon: <Gauge className='w-12 h-12 mb-4 group-hover:text-cyan-300 transition-all' style={{ color: '#06BEF7' }} />
    },
    {
      title: "Reliability",
      description: "Engineered for continuous operation in demanding environments",
      icon: <Droplets className='w-12 h-12 mb-4 group-hover:text-cyan-300 transition-all' style={{ color: '#06BEF7' }} />
    },
    {
      title: "Efficiency",
      description: "Optimized performance with reduced environmental impact",
      icon: <Leaf className='w-12 h-12 mb-4 group-hover:text-cyan-300 transition-all' style={{ color: '#06BEF7' }} />
    }
  ];
  const valueOfferingsCards = [
    {
      title: "Total System Care",
      description: "Flash Cryogenics Total System Care ensures that systems operate at the best possible performance level, so you can focus on your research and measurements.",
      image: "Value Offerings/total system care.png",
      link: "/contact"
    },
    {
      title: "Customer Care",
      description: "We support our customers throughout the lifetime of their system, providing dedicated care to find solutions for any issues.",
      image: "Value Offerings/Customer Care.png",
      link: "/contact"
    },
    {
      title: "Components & Spare parts",
      description: "Our spare part stock helps you access genuine parts quickly to maximize the uptime of your systems.",
      image: "Value Offerings/Components & Spare parts.png",
      link: "/product"
    },
    {
      title: "Flash Lab",
      description: "Flash Lab provides easy and convenient access to a cryogenic measurement system for startups, research groups, and other organizations.",
      image: "Value Offerings/Flash Lab.png",
      link: "/about"
    }
  ];

  useEffect(() => {
    // Hero section animations
    const heroTl = gsap.timeline();

    heroTl.fromTo(
      '.hero-content h1',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
      '-=0.2'
    );

    heroTl.fromTo(
      '.hero-description',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
      '-=0.4'
    );

    heroTl.fromTo(
      '.hero-buttons',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.45'
    );

    gsap.fromTo(
      '.cryo-spotlight-title',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: spotlightRef.current,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(
      '.cryo-spotlight-card',
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: spotlightRef.current,
          start: 'top 75%',
        }
      }
    );

    // Stats section animations with counter effect
    const statsItems = gsap.utils.toArray('.stat-item');

    statsItems.forEach((item, index) => {
      const numberEl = item.querySelector('.stat-number');
      const targetNumber = parseFloat(numberEl.textContent);

      // Set initial value
      gsap.set(numberEl, { textContent: '0' });

      // Create counter animation
      gsap.to(numberEl, {
        textContent: targetNumber,
        duration: 2.5,
        ease: 'power2.out',
        snap: { textContent: 1 },
        stagger: 0.25,
        scrollTrigger: {
          trigger: statsSectionRef.current,
          start: 'top 80%',
          once: true
        },
        onUpdate: function () {
          // Add the plus sign to the displayed number
          numberEl.textContent = Math.ceil(parseFloat(numberEl.textContent)) + '+';
        }
      });

      // Continue with the original animation for the stat item
      gsap.fromTo(
        item,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: statsSectionRef.current,
            start: 'top 80%',
          }
        }
      );
    });

    // Clean up scroll triggers on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Add team member modal effects
  useEffect(() => {
    if (selectedMember) {
      gsap.fromTo(
        ".modal-content",
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );

      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedMember]);

  // Add click outside modal handler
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

  // Handle team card click
  const handleCardClick = (member) => {
    setSelectedMember(member);
  };

  // Close modal function
  const closeModal = () => {
    gsap.to(".modal-content", {
      opacity: 0,
      scale: 0.9,
      y: 20,
      duration: 0.3,
      onComplete: () => setSelectedMember(null)
    });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Precision Cooling for a Smarter Tomorrow</h1>
          <p className="hero-description">
            Flash Cryogenics builds advanced and reliable cryogenic cooling systems for industrial, scientific, and next-generation energy applications. Our technologies are engineered to deliver precision, efficiency, and dependable performance in extreme thermal environments.
          </p>
        </div>
      </section>

      <section className="why-flash-section">
        <div className="why-flash-content">
          <h1>WHY <span style={{ color: '#06BEF7' }}>FLASH CRYOGENICS</span>?</h1>
          <p>
            We design cooling systems that deliver where it counts. Powered by our patented low-impact refrigerant, our products provide global-standard performance without the global price tag. Whether for research labs, universities, or industries like pharma and biotech, we focus on what matters: performance, sustainability, and engineering that simply works.
          </p>
          <div className="why-flash-grid">
            {whyFlashCards.map((card) => (
              <article className="why-flash-card" key={card.title}>
                <div className="why-flash-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <div className="underline"></div>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-partners-section">
        <h2 className="partners-title">Backed By</h2>
        <div className="company-icons-container">
          <div className="company-icons static-icons">
            {companyIcons.map((company, index) => (
              <div className="icon-wrapper" key={index}>
                <a href={company.url} target="_blank" rel="noopener noreferrer" title={company.name}>
                  <img src={company.icon} alt={company.name} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cryo-spotlight-section" ref={spotlightRef}>
        <div className="container">
          <h2 className="cryo-spotlight-title">Our Cool Solutions</h2>
          <div className="cryo-spotlight-grid">
            {spotlightSolutions.map((card) => (
              <Link to={`/solutions/${card.slug}`} className="cryo-spotlight-card-link" key={card.slug}>
                <article className="cryo-spotlight-card">
                  <div className="cryo-spotlight-image-wrap">
                    <img src={card.image} alt={card.title} className="cryo-spotlight-image" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.previewDescription}</p>
                </article>
              </Link>
            ))}
          </div>
          <div className="cryo-spotlight-divider"></div>
        </div>
      </section>

      <section className="value-offerings-gallery-section">
        <div className="container">
          <h2 className="value-offerings-gallery-title">Value Offerings</h2>
          <div className="value-offerings-gallery-divider"></div>
          <div className="value-offerings-gallery-grid">
            {valueOfferingsCards.map((card) => (
              <article className="value-offerings-gallery-card" key={card.title}>
                <div className="value-offerings-gallery-image-wrap">
                  <img src={card.image} alt={card.title} className="value-offerings-gallery-image" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer with improved loading handling */}
      <Suspense fallback={
        <div className="section-loading">
          <div className="loading-pulse"></div>
          <p>Loading footer...</p>
        </div>}>
        <Footer />
      </Suspense>      {/* Sticky Get in Touch Button */}
      <Link to="/contact" className="sticky-get-in-touch-btn">Get in Touch</Link>
    </div>
  );
}

export default Home;
