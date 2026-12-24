import React, { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

export default function Navbar({
  links = [],
  logo = { href: "/", src: "", alt: "Logo" },
  buttons = [{ href: "https://duality-frontend-six.vercel.app/", text: "Duality", type: "primary" }],
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const isHome = location?.pathname === "/"
  const isWhite = isHome && !isScrolled // 👈 White text only at hero section

  useEffect(() => {
    const t = setTimeout(() => setIsExpanded(true), 150)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome])

  const toggleMobileMenu = () => setIsMobileMenuOpen((s) => !s)

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`navbar fixed left-1/2 top-3 -translate-x-1/2 z-50
        transition-all duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)]
        ${isExpanded ? "w-[calc(100%-2rem)] md:w-[calc(100%-14rem)] px-4 py-2" : "w-[50px] px-2 py-1"}
        ${
          isHome
            ? isScrolled
              ? "bg-white/80 border border-gray-300"
              : "bg-white/10 border border-white/30"
            : "bg-white/5 border border-gray-200"
        }
        backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.1)] rounded-full
        flex items-center justify-between overflow-hidden`}
      >
        {/* LEFT: LOGO */}
        <Link to={logo.href} className="flex items-center">
          <img
            src={logo.src}
            alt={logo.alt}
            className={`h-12 w-auto object-contain transition-all duration-500 ease-out
              ${
                isExpanded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            style={{ transitionDelay: "0.5s" }}
          />
        </Link>

        {/* CENTER: NAV LINKS */}
        <ul className="hidden md:flex gap-6 items-center justify-center flex-1">
          {links.map((link, i) => (
            <li
              key={link.name}
              style={{
                transitionDelay: `${600 + i * 100}ms`,
              }}
              className={`transition-all duration-500 ease-out transform
                ${
                  isExpanded
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
            >
              <NavLink link={link} isWhite={isWhite} />
            </li>
          ))}
        </ul>

        {/* RIGHT: BUTTONS */}
        <div className="hidden md:flex items-center gap-2">
          {buttons.map((btn, i) => (
            <Link
              key={btn.text}
              to={btn.href}
              style={{ transitionDelay: `${900 + i * 100}ms` }}
              className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold border-2 transition-all duration-300
                ${
                  isExpanded
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }
                ${
                  btn.type === "primary"
                    ? isWhite
                      ? "text-white border-white hover:bg-white hover:text-black"
                      : "text-black border-black hover:bg-black hover:text-white"
                    : isWhite
                    ? "text-white border-white/70 hover:bg-white/20"
                    : "text-black border-gray-400 hover:bg-gray-200"
                }`}
            >
              {btn.text}
            </Link>
          ))}
        </div>

        {/* MOBILE BURGER */}
        <button
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          className={`md:hidden ml-2 flex flex-col justify-between items-center w-8 h-7 p-1 transition-all
            ${
              isExpanded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          style={{ transitionDelay: "0.5s" }}
        >
          <span
            className={`block w-6 h-0.5 rounded-full transition-transform duration-300 ${
              isWhite ? "bg-white" : "bg-black"
            } ${isMobileMenuOpen ? "rotate-45 translate-y-2.5" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 rounded-full transition-opacity duration-300 ${
              isWhite ? "bg-white" : "bg-black"
            } ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`block w-6 h-0.5 rounded-full transition-transform duration-300 ${
              isWhite ? "bg-white" : "bg-black"
            } ${isMobileMenuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
          />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-40 bg-white/95 backdrop-blur-lg flex flex-col items-center justify-center transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="w-full px-6">
          <ul className="flex flex-col items-center gap-6 mb-6">
            {links.map((link, i) => {
              const isActive = location.pathname === link.href
              return (
                <li
                  key={link.name}
                  style={{ transitionDelay: `${100 + i * 80}ms` }}
                  className={`transform transition-all duration-500 ${
                    isMobileMenuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                >
                  <Link
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-2xl font-semibold transition ${
                      isActive 
                        ? "text-gray-700" 
                        : "text-black hover:text-gray-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-col gap-3 font-bold justify-center items-center">
            {buttons.map((btn) => (
              <Link
                key={btn.text}
                to={btn.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-full border-2 px-5 py-2 text-base w-36 text-center transition
                  ${
                    btn.type === "primary"
                      ? "text-black border-black hover:bg-black hover:text-white"
                      : "text-black border-gray-400 hover:bg-gray-200"
                  }`}
              >
                {btn.text}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </>
  )
}

function NavLink({ link, isWhite }) {
  const location = useLocation()
  const isActive = location.pathname === link.href
  
  return (
    <Link
      to={link.href}
      className={`relative font-bold text-base transition
        ${
          isWhite
            ? isActive 
              ? "text-gray-200" 
              : "text-white hover:text-gray-200"
            : isActive
              ? "text-gray-700"
              : "text-black hover:text-gray-700"
        }`}
    >
      {link.name}
    </Link>
  )
}
