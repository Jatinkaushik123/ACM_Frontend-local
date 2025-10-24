import React, { useEffect, useRef, useState } from 'react';
import techTeamImage from '../../assets/techTeam.JPG';
import marketingTeamImage from '../../assets/MarketingTeam.JPG';
import creativesTeamImage from '../../Creatives.JPG';
import './CreativeAbout.css';
import AnimatedParagraph from '../../components/AnimatedParagraph.jsx';

const CreativeAbout = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useRef(null);
    const [layoutIndex, setLayoutIndex] = useState(0);

    const images = [
        { id: 1, src: techTeamImage, alt: 'Tech Team' },
        { id: 2, src: marketingTeamImage, alt: 'Marketing Team' },
        { id: 3, src: creativesTeamImage, alt: 'Creatives Team' },
    ];

    const layouts = [
        [
            { transform: 'translate(-110%, -50%) scale(0.8)', opacity: 0.8, zIndex: 1 },
            { transform: 'translate(-50%, -80%) scale(1)', opacity: 1, zIndex: 2 },
            { transform: 'translate(10%, -40%) scale(0.8)', opacity: 0.8, zIndex: 1 },
        ],
        [
            { transform: 'translate(-130%, -60%) scale(0.9)', opacity: 0.9, zIndex: 2 },
            { transform: 'translate(20%, -70%) scale(0.8)', opacity: 0.8, zIndex: 1 },
            { transform: 'translate(-30%, 0%) scale(1)', opacity: 1, zIndex: 3 },
        ],
        [
            { transform: 'translate(10%, -50%) scale(1)', opacity: 1, zIndex: 3 },
            { transform: 'translate(-100%, -90%) scale(0.7)', opacity: 0.8, zIndex: 1 },
            { transform: 'translate(-80%, 0%) scale(0.9)', opacity: 0.9, zIndex: 2 },
        ],
    ];

    // Static layout for mobile
    const mobileLayout = [
        { transform: 'translate(0%, 0%) scale(1)', opacity: 1, zIndex: 1 },
        { transform: 'translate(0%, 0%) scale(1)', opacity: 1, zIndex: 1 },
        { transform: 'translate(0%, 0%) scale(1)', opacity: 1, zIndex: 1 },
    ];

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        // Only run animation interval on desktop
        let layoutInterval;
        if (!isMobile) {
            layoutInterval = setInterval(() => {
                setLayoutIndex(prevIndex => (prevIndex + 1) % layouts.length);
            }, 4000);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
            if (layoutInterval) {
                clearInterval(layoutInterval);
            }
            window.removeEventListener('resize', checkMobile);
        };
    }, [isMobile]);

    const containerClass = isVisible ? 'creative-about-container visible' : 'creative-about-container';

    return (
      <div
        className={containerClass}
        style={{ backgroundColor: "white" }}
        ref={sectionRef}
      >
        <div className="about-flex-container ">
          <div className="content-wrapper">
            <h2 className="about-title">Best Emerging Student Chapter</h2>
            <AnimatedParagraph text="Recipient of the honorary mention for Best Emerging Chapter in the country, ACM BMU is the student body representing the internationally renowned Association for Computing Machinery. We are a community of computer enthusiasts committed to advancing technical innovation, curiosity, and collaboration." />
          </div>
          {/* Desktop: Animated floating images */}
          <div className={`floating-images-container ${isMobile ? 'hidden' : ''}`}>
            {images.map((image, index) => (
              <div
                key={image.id}
                className="floating-image-wrapper"
                style={layouts[layoutIndex][index]}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="floating-image"
                />
              </div>
            ))}
          </div>
          {/* Mobile: Static images below text */}
          <div className={`${isMobile ? 'block' : 'hidden'} mt-8 px-4`}>
            <div className="flex flex-row gap-3 max-w-4xl mx-auto">
              {images.map((image) => (
                <div key={image.id} className="flex-1">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full rounded-lg shadow-lg object-cover h-32 sm:h-40"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
};

export default CreativeAbout;
