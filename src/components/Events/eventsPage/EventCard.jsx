import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Eye, X, Calendar, MapPin, Tag } from "lucide-react";

const tagColors = {
  Technology: "bg-blue-50 text-blue-700 hover:bg-blue-100",
  Learning: "bg-purple-50 text-purple-700 hover:bg-purple-100",
  Community: "bg-green-50 text-green-700 hover:bg-green-100",
  Research: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
  Competitions: "bg-yellow-50 text-yellow-700 hover:bg-yellow-100",
  Conferences: "bg-pink-50 text-pink-700 hover:bg-pink-100",
  Networking: "bg-cyan-50 text-cyan-700 hover:bg-cyan-100",
}

const EventModal = ({ isOpen, onClose, event }) => {
  if (!event || !isOpen) return null

  const { image, title, subtitle, tags = [], date, location } = event

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    } catch (error) {
      return dateStr
    }
  }

  useEffect(() => {
    if (!isOpen) return

    const originalOverflow = document.body.style.overflow

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen, onClose])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] bg-black bg-opacity-80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[95vh] overflow-hidden transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 bg-white hover:bg-gray-50 rounded-full p-3 shadow-lg transition-all duration-200 border border-gray-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-slate-400"
          aria-label="Close modal"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="flex flex-col md:flex-row h-full max-h-[95vh]">
          <div className="md:w-1/2 h-64 md:h-auto relative">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          <div className="md:w-1/2 p-8 flex flex-col overflow-y-auto max-h-[95vh]">
            <div className="pr-12 mb-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
                {title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="space-y-6 mb-8 flex-1">
              <div className="flex items-center gap-4 text-slate-700">
                <div className="bg-slate-100 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">Date</div>
                  <div className="font-semibold">{formatDate(date)}</div>
                </div>
              </div>

              {location && location !== "BMU Campus" && (
                <div className="flex items-center gap-4 text-slate-700">
                  <div className="bg-slate-100 p-2 rounded-lg">
                    <MapPin className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-medium">
                      Location
                    </div>
                    <div className="font-semibold">{location}</div>
                  </div>
                </div>
              )}

              {tags && tags.length > 0 && (
                <div className="flex items-start gap-4">
                  <div className="bg-slate-100 p-2 rounded-lg mt-1">
                    <Tag className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-500 font-medium mb-2">
                      Tags
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag, i) => {
                        const colorClass =
                          tagColors[tag] ||
                          "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        return (
                          <span
                            key={i}
                            className={`px-3 py-1.5 rounded-full font-medium text-sm transition-all duration-200 ${colorClass}`}
                          >
                            {tag}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-6">
              <button
                onClick={onClose}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-slate-200 hover:scale-[0.98] focus:outline-none"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function EventCard({ event }) {
  const {
    image = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
    title = "ACM Event",
    subtitle = "Join us for an exciting technology event that will expand your knowledge and connect you with fellow innovators.",
    tags = ["Technology", "Learning", "Community"],
    date = "2024-12-15",
    location = "BMU Campus",
  } = event || {}

  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const truncatedSubtitle =
    subtitle.length > 120 ? subtitle.substring(0, 120) + "..." : subtitle

  const handleCloseModal = () => {
    setIsOpen(false)
    setTimeout(() => {
      document.body.style.overflow = ""
    }, 100)
  }

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-[500px] flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format"
            }}
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md">
            <div className="text-xs font-bold text-slate-900">
              {new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-tight">
            {title}
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
            {truncatedSubtitle}
          </p>

          {/* ✅ Colorful Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags &&
              tags.slice(0, 3).map((tag, i) => {
                const colorClass =
                  tagColors[tag] ||
                  "bg-slate-100 text-slate-700 hover:bg-slate-200"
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

          <button
            onClick={() => setIsOpen(true)}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
        </div>
      </div>

      <EventModal isOpen={isOpen} onClose={handleCloseModal} event={event} />
    </>
  )
}
