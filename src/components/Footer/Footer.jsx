import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaLinkedin, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa"
import { Mail, Phone, MapPin } from "lucide-react"
import Logo from "../../assets/logo.png"

export default function Footer() {
  const [animationTrigger, setAnimationTrigger] = useState(0)
  const [isDoubleClick, setIsDoubleClick] = useState(false)

  // intentionally minimal — background grid animation handled purely by classnames below
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "r") setAnimationTrigger((p) => p + 1) // dev handy replay
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const handleDoubleClick = () => {
    setIsDoubleClick(true)
    setAnimationTrigger((prev) => prev + 1)
    setTimeout(() => setIsDoubleClick(false), 1700)
  }

  return (
    <footer
      className="relative overflow-hidden shadow-2xl hero"
      onDoubleClick={handleDoubleClick}
      aria-label="Site footer"
      style={{ minHeight: "56vh" }}
    >
      {/* ---------- animated tile background (unchanged) ---------- */}
      <div className="hero-background-grid">
        {[...Array(60)].map((_, i) => {
          const row = Math.floor(i / 10)
          const col = i % 10
          const delay = (row + col) * 0.045
          return (
            <div
              key={`${animationTrigger}-${i}`}
              className={`hero-bg-box ${isDoubleClick ? "re-animating" : ""}`}
              style={{ animationDelay: `${delay}s` }}
              aria-hidden
            />
          )
        })}
      </div>

      {/* ---------- content overlay (glass panels so background remains visible) ---------- */}
      <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-12 text-white">
        {/* Top row: logo + tagline + badges */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <img
              src={Logo}
              alt="ACM BMU logo"
              className="h-16 sm:h-18 lg:h-20 w-auto drop-shadow-sm mx-auto sm:mx-0"
            />
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight">
                ACM BMU Student Chapter
              </h3>
              <p className="text-sm text-gray-200 max-w-lg mt-1">
                Advancing computing as a science & profession — events,
                mentorship, and community.
              </p>
            </div>
          </div>

          {/* certification / partner badges (responsive) */}
          {/* <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-3 w-full sm:w-auto">
            <div className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full text-xs font-semibold whitespace-nowrap">
              ACM INDIA
            </div>
            <div className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full text-xs font-semibold whitespace-nowrap">
              Partner: College Council
            </div>
          </div> */}
        </div>

        {/* Middle: main link grid inside subtle glass cards */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {/* Column card (glass) */}
          <div className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">
              ACM at BMU
            </h4>
            <nav className="flex-1">
              <ul className="space-y-2 sm:space-y-3 text-sm text-gray-200">
                <li>
                  <Link to="/" className="hover:text-white transition block">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-white transition block">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/blogs" className="hover:text-white transition block">
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:text-white transition block">
                    Team
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white transition block">
                    Gallery
                  </Link>
                </li>
                <li>
                  <a href="https://duality-acm.netlify.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition block">
                    Duality
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">
              Resources
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-sm text-gray-200 flex-1">
              <li className="opacity-50 cursor-not-allowed">
                <span className="block">
                  Documentation
                  <span className="text-xs ml-2">(Coming Soon)</span>
                </span>
              </li>
              <li className="opacity-50 cursor-not-allowed">
                <span className="block">
                  Workshops
                  <span className="text-xs ml-2">(Coming Soon)</span>
                </span>
              </li>
              <li className="opacity-50 cursor-not-allowed">
                <span className="block">
                  Projects
                  <span className="text-xs ml-2">(Coming Soon)</span>
                </span>
              </li>
              <li>
                <a href="https://chat.whatsapp.com/KnGb0s4aBnr8Whug9eFcHo" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="hover:text-white transition block">
                  Join Community
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 sm:col-span-2 lg:col-span-1 xl:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-2 sm:mb-3">
                Contact Us
              </h4>
              <p className="text-sm text-gray-300 mb-3 sm:mb-4">
                Have a question or want to get involved? Drop us a message and we'll get back to you soon.
              </p>
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const toast = document.createElement('div');
                    // ensure toast appears above other UI (navbar) by increasing z-index
                    toast.className = 'fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transform transition-transform duration-500 ease-in-out';
                    // redundant inline style to guarantee stacking order across environments
                    toast.style.zIndex = '99999';
                  toast.textContent = 'Message sent successfully!';
                  document.body.appendChild(toast);
                  
                  // Clear form
                  e.target.reset();
                  
                  // Remove toast after 3 seconds
                  setTimeout(() => {
                      toast.style.transform = 'translateY(-100%)';
                    setTimeout(() => {
                      document.body.removeChild(toast);
                    }, 500);
                  }, 3000);
                  
                  setAnimationTrigger((p) => p + 1);
                }}
              >
                <textarea
                  aria-label="Your Message"
                  required
                    placeholder="Share your thoughts anonymously..."
                    rows="4"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-black bg-amber-50 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm resize-none"
                ></textarea>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md hover:scale-[1.02] transition-transform font-medium text-sm"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Mail size={14} /> <span>acm@bmu.edu.in</span>
              </div>
              <span className="hidden sm:inline mx-2">·</span>
              <div className="flex items-center gap-2">
                <Phone size={14} /> <span>suvansh.sehgal.23cse@bmu.edu.in</span>
              </div>
            </div>
          </div>

          <div className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6 flex flex-col">
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">
              Social
            </h4>
            <div className="flex flex-col gap-2 sm:gap-3">
              <a
                href="https://www.instagram.com/acm.bmu/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-200 hover:text-white transition"
              >
                <div className="p-1.5 sm:p-2 bg-white/8 rounded-md">
                  <FaInstagram size={16} />
                </div>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@ACMBMU"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-200 hover:text-white transition"
              >
                <div className="p-1.5 sm:p-2 bg-white/8 rounded-md">
                  <FaYoutube size={16} />
                </div>
                <span>YouTube</span>
              </a>
              <a
                href="https://www.linkedin.com/company/acm-bmu/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-200 hover:text-white transition"
              >
                <div className="p-1.5 sm:p-2 bg-white/8 rounded-md">
                  <FaLinkedin size={16} />
                </div>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://twitter.com/acm_bmu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-200 hover:text-white transition"
              >
                <div className="p-1.5 sm:p-2 bg-white/8 rounded-md">
                  <FaTwitter size={16} />
                </div>
                <span>X</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: left = small logo + copyright, right = utility */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4 sm:gap-6 border-t border-white/10 pt-4 sm:pt-6 text-gray-300">
          {/* Copyright section - always centered on mobile */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between w-full gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
              <div className="text-sm">
                <div>© {new Date().getFullYear()} ACM BMU</div>
                <div className="text-xs text-gray-400">
                  All rights reserved
                </div>
              </div>
            </div>

            {/* Utility links */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {/* <a
                href="#"
                className="text-xs sm:text-sm text-gray-300 hover:text-white transition px-2 sm:px-3 py-1.5 sm:py-2 rounded-md bg-white/6"
              >
                Privacy
              </a> */}
              <a
                href="#"
                className="text-xs sm:text-sm text-gray-300 hover:text-white transition px-2 sm:px-3 py-1.5 sm:py-2 rounded-md bg-white/6"
              >
                Made by : Technincal Team @ ACM 2025
              </a>

              {/* <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-white/12 to-white/6 hover:from-white/20 transition text-xs sm:text-sm"
                aria-label="Back to top"
              >
                ↑ Top
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}