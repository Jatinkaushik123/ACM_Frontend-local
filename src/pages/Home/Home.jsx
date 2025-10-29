import { useState, useEffect } from 'react';
import  BlogHome from '../../components/Home/blog-home.jsx';
import '../../styles/template.css';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FaLinkedin, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';
import libraryImage from '../../assets/libraryCard.png';
import CreativeAbout from '../../components/Home/CreativeAbout.jsx';
import Events from "../../components/Events/homeEvents/Events.jsx"

export default function Home() {
  const [borderRadius, setBorderRadius] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 400
      const maxRadius = isMobile ? 60 : 120 // Smaller radius on mobile

      const radius = Math.min(maxRadius, (scrollY / maxScroll) * maxRadius)
      setBorderRadius(radius)
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener('resize', checkMobile)
    }
  }, [isMobile])

  const handleScrollDown = () => {
    const creativeAboutSection = document.getElementById("creative-about");
    if (creativeAboutSection) {
      creativeAboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className="min-h-[60vh] md:min-h-screen hero relative overflow-hidden"
        style={{
          borderBottomLeftRadius: `${borderRadius}px`,
          borderBottomRightRadius: `${borderRadius}px`,
        }}
      >
        {/* Responsive Grid Background */}
        <div className="hero-background-grid">
          {[...Array(isMobile ? 24 : 60)].map((_, i) => {
            const gridCols = isMobile ? (window.innerWidth < 480 ? 4 : 6) : 10
            const row = Math.floor(i / gridCols)
            const col = i % gridCols
            const delay = (row + col) * 0.1
            return (
              <div
                key={i}
                className={`hero-bg-box ${isMobile ? 'hero-bg-box-mobile' : ''}`}
                style={{ animationDelay: `${delay}s` }}
              ></div>
            )
          })}
        </div>
        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] md:min-h-screen px-4 py-6 md:py-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white animate-fade-in-down leading-tight"
              style={{ animationDelay: "0.2s" }}
            >
              Welcome to ACM BMU
            </h1>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white animate-fade-in-down leading-tight mt-2"
              style={{ animationDelay: "0.4s" }}
            >
              Student Chapter
            </h1>
            <h4
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-white mt-4 md:mt-6 animate-fade-in-up px-4"
              style={{ animationDelay: "0.6s" }}
            >
              Advancing Computing as a Science & Profession.
            </h4>
            
            {/* Social Media Links - Mobile view (below text) */}
            <div className="md:hidden flex justify-center space-x-6 mt-6 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <FaYoutube className="w-6 h-6" />
              </a>
              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors"
              >
                <FaTwitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Social Media Links - Desktop view (side positioning) */}
        <div className="hidden md:flex absolute top-1/2 left-2 sm:left-4 -translate-y-1/2 z-20 flex-col space-y-3 sm:space-y-6">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <FaYoutube className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <FaTwitter className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-6 sm:bottom-10 text-center w-full animate-fade-in-up cursor-pointer px-4"
          style={{ animationDelay: "0.8s" }}
          onClick={handleScrollDown}
        >
          <p className="text-white mb-2 text-sm sm:text-base">Scroll to dive into ACM BMU</p>
          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-white mx-auto animate-bounce-slow" />
        </div>
      </div>

      <div id="creative-about" className="bg-gray-50">
        <CreativeAbout />
      </div>

      {/* <div className="box">
                <h1 className="heading">Dive into ACM BMU Student Chapter</h1>
                <HomeEvents />
            </div> */}
      <div className="bg-white ">
        <Events />
      </div>
      <div className="bg-slate-50">
        <BlogHome />
      </div>
      <div className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="flex flex-col items-center px-4">
          <h1 className="about-title text-[#001943] mb-6 sm:mb-8 text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
            ACM BMU Student Library
          </h1>
          <a
            href="https://dl.acm.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-4xl px-4"
          >
            <img
              src="https://associationcomputingmachinery.wordpress.com/wp-content/uploads/2025/10/dl-copy.webp?w=2048"
              alt="ACM BMU Student Library"
              className="w-full rounded-2xl sm:rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105"
            />
          </a>
        </div>
      </div>
    </>
  )
}