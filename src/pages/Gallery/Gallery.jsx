import React, { useState } from 'react';
import { Grid, Image as ImageIcon, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../../data/galleryData';

const EventCarousel = ({ eventNames, activeEvent, onEventChange }) => {
  const scrollRef = React.useRef(null)

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" })
  }

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" })
  }

  return (
    <div className="relative mb-8 ">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-slate-800">
          Browse by Event
        </h3>
        <div className="flex gap-2">
          <button
            onClick={scrollLeft}
            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 hover:border-slate-300"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 hover:border-slate-300"
          >
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <button
          onClick={() => onEventChange("All")}
          className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
            activeEvent === "All"
              ? "bg-slate-900 text-white shadow-lg"
              : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300"
          }`}
        >
          All Events ({galleryImages.length})
        </button>
        {eventNames.map((eventName) => {
          const eventImages = galleryImages.filter(
            (img) => img.event === eventName
          )
          return (
            <button
              key={eventName}
              onClick={() => onEventChange(eventName)}
              className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeEvent === eventName
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300"
              }`}
            >
              {eventName} ({eventImages.length})
            </button>
          )
        })}
      </div>
    </div>
  )
}

const ProfessionalImageCard = ({ image, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      className="group relative  rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-slate-300 transform hover:-translate-y-1"
      style={{
        animationDelay: `${index * 0.1}s`,
        animation: "fadeInUp 0.6s ease-out forwards",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
            <ImageIcon className="text-slate-400" size={32} />
          </div>
        )}
        <img
          src={image.imageUrl}
          alt={`${image.event} gallery`}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } ${isHovered ? "scale-105" : "scale-100"}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center text-white">
              <div className="flex items-center space-x-2 text-sm">
                <Calendar size={14} />
                <span>{image.event}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
const Gallery = () => {
  const [activeEvent, setActiveEvent] = useState("All")

  // Get unique event names
  const eventNames = [...new Set(galleryImages.map((image) => image.event))]

  // Filter images based on selected event
  const filteredImages =
    activeEvent === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.event === activeEvent)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      {/* <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Grid className="mr-4 text-blue-400" size={48} />
              <h1 className="text-5xl md:text-6xl font-bold">Gallery</h1>
            </div>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
              Moments that matter, memories that last forever
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
               <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="text-3xl font-bold text-blue-400 mb-2">{galleryImages.length}</div>
                <div className="text-white">Total Images</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="text-3xl font-bold text-green-400 mb-2">{eventNames.length}</div>
                <div className="text-white">Events Covered</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="text-3xl font-bold text-yellow-400 mb-2">5+</div>
                <div className="text-white">Years of Memories</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="text-3xl font-bold text-purple-400 mb-2">∞</div>
                <div className="text-white">Stories Captured</div>
              </div> 
            </div>
          </div>
        </div>
      </div> */}

      <div className="container mx-auto px-6 py-12 ">
        {/* Gallery Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-2">
            Our Moments Collection
          </h2>
          <p className="text-slate-600 text-center">
            {activeEvent === "All"
              ? `Showing all ${filteredImages.length} images from ${eventNames.length} events`
              : `Showing ${filteredImages.length} images from ${activeEvent}`}
          </p>
        </div>

        {/* Event Carousel */}
        <EventCarousel
          eventNames={eventNames}
          activeEvent={activeEvent}
          onEventChange={setActiveEvent}
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <ProfessionalImageCard
              key={`${image.event}-${index}`}
              image={image}
              index={index}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <ImageIcon className="mx-auto h-16 w-16 text-slate-400 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No images found
            </h3>
            <p className="text-slate-500">
              Try selecting a different event from the carousel above.
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

export default Gallery;