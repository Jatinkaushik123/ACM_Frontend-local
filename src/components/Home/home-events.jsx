import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

import events from '../../assets/events.jpg'
import gallery from '../../assets/gallery.JPG'  
import duality from '../../assets/duality.png'  
import blogs from '../../assets/blogs.JPG'  
import team from '../../assets/team.JPG'
export default function HomeEvents() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  
  const data = [
    {
      title: "Events",
      description: " ",
      img: events,
      redirect: { path: "/events" },
    },
    {
      title: "Blogs",
      description: " ",
      img: blogs,
      redirect: { path: "/blogs" },
    },
    {
      title: "Duality",
      description: " ",
      img: duality,
      redirect: { path: "/duality" },
    }, {
      title: "Gallery",
      description: " ",
      img: gallery,
      redirect: { path: "/gallery" },
    },
    {
      title: "Team",
      description: "",
      img: team,
      redirect: { path: "/team" },
    },
  ];

  const itemsPerView = 3; // Number of cards to show at once
  const maxIndex = Math.max(0, data.length - itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? maxIndex : prevIndex - 1
    );
  };

  return (
    <div className="w-full max-w-7xl">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        {/* Cards Container */}
        <div 
          className="flex transition-transform duration-300 ease-in-out gap-6"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {data.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-60 h-[50vh] md:h-[70vh] bg-blue-300 rounded-2xl flex flex-col justify-between p-6 relative cursor-pointer transition-all duration-300 ease-in-out hover:w-72 hover:shadow-xl overflow-hidden"
              style={{ 
                minWidth: `${100 / itemsPerView - 2}%`
              }}
              onClick={() => {
                if (item.redirect?.path) {
                  navigate(item.redirect.path);
                }
              }}
            >
              {/* Background Image with Scale Effect */}
              {item.img && (
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
                />
              )}
              
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black/20 rounded-2xl transition-all duration-300 ease-in-out hover:bg-black/30"></div>
              <h3 className="text-2xl font-bold text-white relative z-10 transition-all duration-300 ease-in-out">{item.title}</h3>
              
              {/* Redirect Button - Bottom Right */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent double navigation from card click
                  if (item.redirect?.path) {
                    navigate(item.redirect.path);
                  }
                }}
                className="absolute bottom-6 right-6 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-3 transition-all duration-300 ease-in-out group z-10 hover:scale-110"
                aria-label={`Go to ${item.title}`}
              >
                <ArrowUpRight className="w-5 h-5 text-white group-hover:scale-125 transition-transform duration-300 ease-in-out" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls at Bottom */}
      <div className="flex justify-end items-center mt-6 gap-4">
        <button
          onClick={prevSlide}
          className="bg-gray-300 hover:bg-gray-400 rounded-full p-3 transition-all duration-200 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        
        <button
          onClick={nextSlide}
          className="bg-gray-300 hover:bg-gray-400 rounded-full p-3 transition-all duration-200 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </div>
  )
}