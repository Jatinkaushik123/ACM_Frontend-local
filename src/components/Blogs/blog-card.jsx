import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, User, Calendar, Clock } from 'lucide-react';

export default function BlogCard({ blogs }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Auto-advance carousel
  useEffect(() => {
    if (isPaused || blogs.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % blogs.length);
    }, 6000); // Increased to 6 seconds for better readability

    return () => clearInterval(interval);
  }, [blogs.length, isPaused]);

  // Reset image loaded state when current index changes
  useEffect(() => {
    setImageLoaded(false);
  }, [currentIndex]);

  const goToSlide = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextSlide = () => {
    if (isAnimating) return;
    goToSlide((currentIndex + 1) % blogs.length);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    goToSlide((currentIndex - 1 + blogs.length) % blogs.length);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (!blogs || blogs.length === 0) {
    return (
      <div className="w-full h-96 bg-slate-100 rounded-3xl flex items-center justify-center">
        <p className="text-slate-500">No featured blogs available</p>
      </div>
    );
  }

  const currentBlog = blogs[currentIndex];

  return (
    <div 
      className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-[400px]">
        
        {/* Content Side */}
        <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center relative">
          {/* Blog Category/Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 w-fit border border-blue-100">
            <span>Featured Article</span>
          </div>

          {/* Blog Title */}
          <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-900 mb-4 leading-tight">
            {currentBlog.title}
          </h1>

          {/* Blog Excerpt */}
          {currentBlog.excerpt && (
            <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8 max-w-2xl">
              {currentBlog.excerpt}
            </p>
          )}

          {/* Blog Meta Information */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-6 text-sm text-slate-500 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <span className="font-medium">{currentBlog.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <span>{formatDate(currentBlog.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <span>{currentBlog.time}</span>
            </div>
          </div>

          {/* Read More Button */}
          <button
            onClick={() => window.open(currentBlog.redirect, '_blank')}
            className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98] w-fit text-base"
          >
            Read Full Article
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>

        {/* Image Side */}
        <div className="lg:w-2/5 relative overflow-hidden bg-slate-100">
          {/* Loading placeholder */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
              <div className="text-slate-400">Loading...</div>
            </div>
          )}
          
          <img 
            src={currentBlog.image} 
            alt={currentBlog.title}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              // Better fallback image related to tech/coding
              e.target.src = "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&auto=format";
              setImageLoaded(true);
            }}
          />
          
          {/* Gradient overlay for better text readability if needed */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category badge on image */}
          {currentBlog.category && (
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm text-slate-900 px-3 py-1.5 rounded-lg text-sm font-semibold shadow-lg">
              {currentBlog.category}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      {blogs.length > 1 && (
        <>
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white text-slate-700 p-3 rounded-full shadow-lg border border-slate-200 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:ring-4 focus:ring-slate-200 z-10"
            disabled={isAnimating}
            aria-label="Previous article"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-white text-slate-700 p-3 rounded-full shadow-lg border border-slate-200 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:ring-4 focus:ring-slate-200 z-10"
            disabled={isAnimating}
            aria-label="Next article"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
            {blogs.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full focus:ring-2 focus:ring-slate-300 ${
                  index === currentIndex 
                    ? 'w-8 h-3 bg-slate-900' 
                    : 'w-3 h-3 bg-slate-300 hover:bg-slate-500'
                }`}
                disabled={isAnimating}
                aria-label={`Go to article ${index + 1}`}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-200">
            <div 
              className="h-full bg-slate-900 transition-all duration-500 ease-out"
              style={{ width: `${((currentIndex + 1) / blogs.length) * 100}%` }}
            />
          </div>
        </>
      )}

      {/* Article count indicator */}
      <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm text-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg">
        {currentIndex + 1} of {blogs.length}
      </div>
    </div>
  );
}