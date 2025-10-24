import React, { useState, useEffect } from 'react';
import './FlashingImage.css';

const FlashingImage = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [images]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="flashing-image-container">
      <img
        src={images[currentImageIndex].imageUrl}
        alt={images[currentImageIndex].event}
        className="flashing-image"
      />
    </div>
  );
};

export default FlashingImage;
