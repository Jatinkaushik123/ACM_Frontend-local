import React, { useState, useEffect } from "react";
import { Mail, Linkedin, ExternalLink } from "lucide-react";

function TeamCard({
  name = "Team Member",
  description = "Passionate about technology and innovation, dedicated to making a difference in the tech community.",
  role = "Team Member",
  linkedinUrl = "#",
  mailUrl = "mailto:member@example.com",
  src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format",
  onHoverChange,
  department = "General",
  level = "executive"
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (typeof onHoverChange === "function") {
      try {
        onHoverChange(isHovered);
      } catch (e) {
        console.error("onHoverChange threw:", e);
      }
    }

    if (isHovered) {
      const img = new Image();
      img.src = src;
    }
  }, [isHovered, onHoverChange, src]);

  const getLevelColor = (level) => {
    switch(level) {
      case 'mentor': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'leadership': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'executive': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <article
      className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 w-full max-w-sm h-[520px] flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden bg-slate-100">
        {/* Loading placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
            <div className="text-slate-400 text-sm">Loading...</div>
          </div>
        )}

        <img
          src={src}
          alt={`${name} - ${role}`}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format"
            setImageLoaded(true)
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Level badge */}
        <div
          className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-semibold border backdrop-blur-sm`}
        >
          {level === "mentor"
            ? "Mentor"
            : level === "leadership"
            ? "Leadership"
            : "Executive"}
          Hello
        </div>

        {/* Department badge */}
        {department && (
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md">
            {department}
          </div>
        )}

        {/* Social links overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex gap-3">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/95 backdrop-blur-sm hover:bg-white text-slate-700 hover:text-blue-600 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 focus:ring-4 focus:ring-white/50"
              aria-label={`${name}'s LinkedIn profile`}
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={mailUrl}
              className="bg-white/95 backdrop-blur-sm hover:bg-white text-slate-700 hover:text-green-600 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 focus:ring-4 focus:ring-white/50"
              aria-label={`Email ${name}`}
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Role */}
        <div className="mb-3">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
            {role}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors duration-200">
          {name}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed flex-1 line-clamp-4">
          {description}
        </p>

        {/* Contact Button */}
        <div className="mt-6 flex gap-2">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 focus:ring-4 focus:ring-slate-200 active:scale-[0.98] text-sm"
          >
            Connect
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={mailUrl}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
            aria-label={`Email ${name}`}
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default TeamCard;
