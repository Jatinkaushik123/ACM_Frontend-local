import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [slideUp, setSlideUp] = useState(false);
  
  useEffect(() => {
    // Start fade out animation
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 4200); // Start fade out after all animations complete
    
    // Start slide up animation (overlapping with fade)
    const slideTimer = setTimeout(() => {
      setSlideUp(true);
    }, 4400); // Start slide up shortly after fade begins
    
    // Complete preloader after smooth transition
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5400); // Complete after smooth transition

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(slideTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`preloader-container ${fadeOut ? 'fade-out' : ''} ${slideUp ? 'slide-up' : ''}`}>
      <div className="preloader-content">
        <svg 
          width="200" 
          height="200" 
          viewBox="0 0 3435 3416" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="animated-logo"
        >
          <circle cx="3254" cy="1708" r="181" fill="black" className="circle circle-1"/>
          <circle cx="1663" cy="3235" r="181" fill="black" className="circle circle-2"/>
          <circle cx="181" cy="1708" r="181" fill="black" className="circle circle-3"/>
          <circle cx="1663" cy="181" r="181" fill="black" className="circle circle-4"/>
          <path 
            d="M181 1736L1661.5 3235V181M181 1736H3253.5L1661.5 181M181 1736L1661.5 181" 
            stroke="black" 
            strokeWidth="80"
            className="logo-path"
          />
        </svg>
        
        {/* Welcome Text - Static */}
        <div className="welcome-text">
          <span className="static-text">Welcome to ACM BMU Student Chapter</span>
        </div>
      </div>
      
      {/* Overlay for smooth transition */}
      <div className="transition-overlay"></div>
    </div>
  );
};

export default Preloader;