import React, { useState } from 'react';
import Slider from 'react-slick';
import ImageCard from '../../components/Gallery/ImageCard';
import FlashingImage from '../../components/Gallery/FlashingImage';
import './Gallery.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import '../../components/Gallery/FlashingImage.css';
import { galleryImages } from '../../data/galleryData';

export default function Gallery() {
  const allImages = galleryImages;

  const [filteredImages, setFilteredImages] = useState(allImages);
  const [selectedEvent, setSelectedEvent] = useState("All");

  const events = ["All", ...new Set(allImages.map(image => image.event))];

  const handleFilter = (event) => {
    setSelectedEvent(event);
    if (event === "All") {
      setFilteredImages(allImages);
    } else {
      setFilteredImages(allImages.filter(image => image.event === event));
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className="gallery-container ">
      <FlashingImage images={allImages} />
      <div className="carousel-container">
        <Slider {...settings}>
          {events.map((event) => (
            <div key={event} onClick={() => handleFilter(event)}>
              <h3
                className={`event-title ${
                  selectedEvent === event ? "active" : ""
                }`}
              >
                {event}
              </h3>
            </div>
          ))}
        </Slider>
      </div>
      <div className="gallery-grid">
        {filteredImages.map((image, index) => (
          <ImageCard key={index} imageUrl={image.imageUrl} />
        ))}
      </div>
    </div>
  )
}


    