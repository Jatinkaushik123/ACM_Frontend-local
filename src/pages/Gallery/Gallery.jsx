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
      <section className="relative mx-6 mt-6 overflow-hidden rounded-3xl bg-slate-900 text-white sm:mx-10 lg:mx-12">
        <div className="absolute inset-0">
          <div className="absolute inset-0 animate-pulse bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.05)_50%,transparent_75%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.1),transparent_50%)]" />
        </div>

        <div className="relative z-10 px-6 py-14 text-center sm:px-8 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
              <Grid className="h-4 w-4" />
              ACM BMU Memories
            </div>

            <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Moments That Matter
              <span className="block text-blue-300">Memories That Last</span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
              A look back at the people, projects, and experiences that bring our community together.
            </p>

            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              <GalleryMetric icon={ImageIcon} value={galleryImages.length} label="Photos" />
              <GalleryMetric icon={Calendar} value={eventNames.length} label="Events" />
              <GalleryMetric icon={Grid} value="5+" label="Years of Memories" />
              <GalleryMetric icon={ImageIcon} value="∞" label="Stories Captured" />
            </div>
          </div>
        </div>
      </section>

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

function GalleryMetric({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors duration-300 hover:bg-white/10 sm:p-6">
      <Icon className="mx-auto mb-2 h-6 w-6 text-blue-300 sm:mb-3 sm:h-8 sm:w-8" />
      <div className="mb-1 text-xl font-bold text-white sm:text-2xl md:text-3xl">{value}</div>
      <div className="text-xs font-medium text-white/70 sm:text-sm">{label}</div>
    </div>
  )
}

export default Gallery;
