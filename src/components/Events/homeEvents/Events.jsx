import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, Tag } from "lucide-react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { supabase } from '../../../supabaseClient'

const tagColors = {
  Technology: "bg-blue-50 text-blue-700",
  Learning: "bg-purple-50 text-purple-700",
  Community: "bg-green-50 text-green-700",
  Research: "bg-indigo-50 text-indigo-700",
  Competitions: "bg-yellow-50 text-yellow-700",
  Conferences: "bg-pink-50 text-pink-700",
  Networking: "bg-cyan-50 text-cyan-700",
};

const collageSlide = {
  id: 5,
  collage: true,
  images: [
    "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-10-03-at-19.25.31.png?w=800",
    "https://picturesque66.wordpress.com/wp-content/uploads/2025/06/mg_8767.jpg?w=2045",
    "https://nexus-media.bmu.edu.in/nexus/gallery/thumbnails/default/1752394243196-copy_of_img_4309.webp",
    "https://picturesque66.wordpress.com/wp-content/uploads/2025/06/mg_8767.jpg?w=2045",
    "https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-10-03-at-19.25.31.png?w=800",
    "https://picturesque66.wordpress.com/wp-content/uploads/2025/06/mg_8767.jpg?w=2045",
    "https://nexus-media.bmu.edu.in/nexus/gallery/thumbnails/default/1752394243196-copy_of_img_4309.webp",
    "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?q=80&w=300&auto=format&fit=crop",
    "https://picturesque66.wordpress.com/wp-content/uploads/2025/06/mg_8767.jpg?w=2045",
  ],
};

const brandColor = "#001943"

// Separate component for scroll animation
function ScrollAnimatedEvents({ slides, current, setCurrent, isMobile, navigate, containerRef }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(slides.length - 1) * 75}%`]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      const newCurrent = Math.round(latest * (slides.length - 1));
      if (newCurrent !== current) {
        setCurrent(newCurrent);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, slides.length, current, setCurrent]);

  const scrollToSlide = (slideIndex) => {
    if (containerRef.current) {
      const containerHeight = containerRef.current.offsetHeight;
      const scrollTop = containerRef.current.offsetTop + (slideIndex / (slides.length - 1)) * (containerHeight - window.innerHeight);
      window.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }
  };

  const nextSlide = () => {
    if (current < slides.length - 1) {
      const newCurrent = current + 1;
      setCurrent(newCurrent);
      scrollToSlide(newCurrent);
    }
  }

  const prevSlide = () => {
    if (current > 0) {
      const newCurrent = current - 1;
      setCurrent(newCurrent);
      scrollToSlide(newCurrent);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${slides.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative w-full max-w-4xl mx-auto px-4"
        >
          <h1 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-800 px-4">
            Dive into ACM Events
          </h1>

          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500 ease-out items-start"
              style={{ x }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className={`${isMobile ? 'w-[95%]' : 'w-[75%]'} flex-shrink-0 px-3`}>
                  <div className={`bg-white border border-gray-200 rounded-xl shadow-md p-4 md:p-6 ${isMobile ? 'flex flex-col' : 'flex flex-row'} gap-4 md:gap-6 items-center ${isMobile ? 'h-auto min-h-[28rem]' : 'h-[22rem]'}`}>
                    {!slide.collage ? (
                      <>
                        {isMobile ? (
                          <>
                            <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-lg">
                              <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover shadow-sm"
                                loading="lazy"
                              />
                            </div>
                            
                            <div className="w-full flex flex-col gap-3 text-center">
                              <div className="text-sm font-semibold text-gray-500">
                                Date: {slide.step}
                              </div>
                              <h2 className="text-xl font-bold text-gray-800">
                                {slide.title}
                              </h2>
                              
                              <div className="flex flex-wrap justify-center gap-2 mb-2">
                                {slide.tags.slice(0, 3).map((tag, i) => {
                                  const colorClass = tagColors[tag] || "bg-slate-100 text-slate-700"
                                  return (
                                    <span
                                      key={i}
                                      className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-200 ${colorClass}`}
                                    >
                                      <Tag className="w-3 h-3" />
                                      {tag}
                                    </span>
                                  )
                                })}
                              </div>
                              
                              <div className="flex justify-center mt-4">
                                <button className="px-8 py-3 rounded-lg bg-black text-white text-base font-medium hover:opacity-90 transition-opacity" onClick={() => navigate("/events")}>
                                  Visit Event
                                </button>
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="w-1/2 flex flex-col justify-between h-full">
                              <div className="flex flex-col gap-3">
                                <div className="text-sm font-semibold text-gray-500">
                                  Date: {slide.step}
                                </div>
                                <h2 className="text-lg font-bold text-gray-800">
                                  {slide.title}
                                </h2>
                                
                                <div className="flex flex-wrap gap-2 mb-2">
                                  {slide.tags.slice(0, 3).map((tag, i) => {
                                    const colorClass = tagColors[tag] || "bg-slate-100 text-slate-700"
                                    return (
                                      <span
                                        key={i}
                                        className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-200 ${colorClass}`}
                                      >
                                        <Tag className="w-3 h-3" />
                                        {tag}
                                      </span>
                                    )
                                  })}
                                </div>
                                
                                <p className="text-gray-600 leading-relaxed text-sm line-clamp-3">
                                  {slide.description}
                                </p>
                              </div>

                              <div className="flex gap-3 mt-4">
                                <button className="px-6 py-2 rounded-md bg-black text-white text-sm hover:opacity-90 transition-opacity" onClick={() => navigate("/events")}>
                                  Visit Event
                                </button>
                              </div>
                            </div>

                            <div className="w-1/2 h-full flex items-center justify-center overflow-hidden rounded-lg">
                              <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover shadow-sm"
                                loading="lazy"
                              />
                            </div>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center relative">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`collage-${slide.id}-${current}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55 }}
                            className="w-full h-full flex items-center justify-center"
                          >
                            <div className={`absolute inset-0 grid ${isMobile ? 'grid-cols-2 grid-rows-4' : 'grid-cols-3 grid-rows-3'} gap-2 p-2`}>
                              {slide.images.slice(0, isMobile ? 8 : 9).map((img, index) => (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{
                                    delay: index * 0.1,
                                    duration: 0.5,
                                    ease: "easeOut",
                                  }}
                                  className="overflow-hidden rounded-lg shadow-sm"
                                >
                                  <img
                                    src={img}
                                    alt={`Event collage ${index + 1}`}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                  />
                                </motion.div>
                              ))}
                            </div>

                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.8, duration: 0.6 }}
                              className={`relative z-10 flex flex-col items-center gap-4 ${isMobile ? 'p-4' : 'p-6'} rounded-2xl backdrop-blur-md bg-white/80 border border-white/20 shadow-lg`}
                            >
                              <div className="text-center">
                                <div className={`${isMobile ? 'text-base' : 'text-sm'} font-semibold text-gray-700`}>
                                  Check events for more
                                </div>
                                <div className={`${isMobile ? 'text-sm' : 'text-xs'} text-gray-500 mt-1`}>
                                  Highlights, workshops & contests
                                </div>
                              </div>

                              <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => navigate("/events")}
                                className={`${isMobile ? 'px-10 py-4 text-base' : 'px-8 py-3 text-sm'} rounded-xl font-semibold shadow-md transition-all`}
                                style={{
                                  background: brandColor,
                                  color: "white",
                                }}
                              >
                                Explore events →
                              </motion.button>
                            </motion.div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* <div className="flex items-center mt-8 px-3 gap-4">
            <div className="flex-1 h-2 rounded-full flex overflow-hidden">
              {slides.map((_, idx) => (
                <div
                  key={idx}
                  className="flex-1 relative"
                  style={{
                    backgroundColor: idx <= current ? brandColor : "#e5e7eb",
                  }}
                >
                  {idx <= current && (
                    <div className="absolute inset-0 bg-white opacity-20 blur-[2px]" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                disabled={current === 0}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-300 shadow hover:bg-gray-100 disabled:opacity-40 transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 text-gray-700" />
              </button>
              <button
                onClick={nextSlide}
                disabled={current === slides.length - 1}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-300 shadow hover:bg-gray-100 disabled:opacity-40 transition-all"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </button>
            </div>
          </div> */}
        </motion.div>
      </div>
    </div>
  )
}

export default function Events() {
  const [current, setCurrent] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)
  const [isClient, setIsClient] = useState(false)
  const navigate = useNavigate()

  const containerRef = useRef(null);

  // Ensure client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true)
        
        const { data: events, error } = await supabase
          .from('events')
          .select('*')
          .order('dateofevent', { ascending: false })

        if (error) throw error

        const sortedEvents = events || []
        const eventSlides = sortedEvents.slice(0, 4).map((event) => {
          let tags = ["Technology", "Learning", "Community"]
          
          if (event.tags) {
            if (typeof event.tags === 'string' && event.tags.length > 0) {
              try {
                tags = event.tags.split(',').map(t => t.trim()).filter(Boolean)
              } catch (e) {
                console.warn('Tags split failed:', e)
              }
            } else if (Array.isArray(event.tags) && event.tags.length > 0) {
              tags = event.tags
            }
          }

          return {
            id: event.id,
            step: new Date(event.dateofevent).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
            title: event.name_event || event.name || "Untitled Event",
            description: event.description || "",
            image: event.picture || "https://via.placeholder.com/400",
            tags: tags,
          }
        })

        const fullSlides = [...eventSlides, collageSlide]
        setSlides(fullSlides)
      } catch (error) {
        console.error('Error fetching events:', error)
        const fallbackSlides = [{
          id: 1,
          step: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
          title: "Upcoming Event",
          description: "Join us for our next amazing event!",
          image: "https://via.placeholder.com/400",
          tags: ["Technology", "Community"],
        }, collageSlide]
        setSlides(fallbackSlides)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => {
      window.removeEventListener('resize', checkMobile)
    }
  }, []);

  if (loading || !isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading events...</div>
      </div>
    )
  }

  if (slides.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-gray-600">No events found.</div>
      </div>
    )
  }

  return (
    <ScrollAnimatedEvents 
      slides={slides}
      current={current}
      setCurrent={setCurrent}
      isMobile={isMobile}
      navigate={navigate}
      containerRef={containerRef}
    />
  )
}