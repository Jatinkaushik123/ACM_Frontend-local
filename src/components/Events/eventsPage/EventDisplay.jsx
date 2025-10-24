// import React, { useState, useEffect, useRef } from "react"
// import EventCard from "./EventCard"
// import { events } from "../../../data/events"
// import {
//   Calendar,
//   Code,
//   BookOpen,
//   Users2,
//   Trophy,
//   Palette,
//   Network,
//   Search,
//   X,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"
// 
// /**
//  * EventDisplay.jsx
//  * - Persistent, professional search bar (debounced + Enter to submit)
//  * - Colored category tabs (same layout as before)
//  * - Search + category filters combined
//  * - Accessible and keyboard friendly
//  */
// 
// export default function EventDisplay() {
//   const [activeCategory, setActiveCategory] = useState("all")
//   const [query, setQuery] = useState("") // immediate input value
//   const [appliedQuery, setAppliedQuery] = useState("") // debounced/applied search
//   const debounceRef = useRef(null)
//   const inputRef = useRef(null)
//   const carouselRef = useRef(null)
//   const [canScrollLeft, setCanScrollLeft] = useState(false)
//   const [canScrollRight, setCanScrollRight] = useState(true)
// 
//   // make a defensively-copied sorted list
//   const sortedEvents = React.useMemo(() => {
//     return [...events].sort((a, b) => new Date(b.date) - new Date(a.date))
//   }, [])
// 
//   // categories (same as your design)
//   const categories = [
//     { id: "all", name: "All Events", icon: Calendar, color: "blue" },
//     { id: "hackathons", name: "Hackathons", icon: Code, color: "purple" },
//     { id: "workshops", name: "Workshops", icon: BookOpen, color: "green" },
//     { id: "research", name: "Research", icon: Users2, color: "indigo" },
//     { id: "competitions", name: "Competitions", icon: Trophy, color: "yellow" },
//     { id: "conferences", name: "Conferences", icon: Palette, color: "pink" },
//     { id: "networking", name: "Networking", icon: Network, color: "cyan" },
//   ]
// 
//   // categorize helper (same logic you used)
//   const categorizeEvent = (event) => {
//     const name = (event.name || "").toLowerCase()
//     const description = (event.description || "").toLowerCase()
// 
//     if (name.includes("hack") || description.includes("hackathon"))
//       return "hackathons"
//     if (
//       name.includes("workshop") ||
//       description.includes("workshop") ||
//       name.includes("ui/ux") ||
//       name.includes("git")
//     )
//       return "workshops"
//     if (name.includes("research") || description.includes("research"))
//       return "research"
//     if (
//       name.includes("duality") ||
//       description.includes("programming") ||
//       description.includes("algorithm")
//     )
//       return "competitions"
//     if (
//       name.includes("glitch") ||
//       name.includes("summit") ||
//       description.includes("innovation fest")
//     )
//       return "conferences"
//     if (
//       name.includes("connect") ||
//       name.includes("links") ||
//       name.includes("hello world") ||
//       description.includes("networking")
//     )
//       return "networking"
//     return "other"
//   }
// 
//   // debounce appliedQuery (300ms). hitting Enter sets immediately.
//   useEffect(() => {
//     if (debounceRef.current) clearTimeout(debounceRef.current)
//     debounceRef.current = setTimeout(() => {
//       setAppliedQuery(query.trim())
//     }, 300)
//     return () => {
//       if (debounceRef.current) clearTimeout(debounceRef.current)
//     }
//   }, [query])
// 
//   // helper: safe lowercase string for comparisons
//   const normal = (s) =>
//     String(s || "")
//       .toLowerCase()
//       .trim()
// 
//   // combined filtering: appliedQuery + activeCategory
//   const filteredEvents = React.useMemo(() => {
//     const q = normal(appliedQuery)
// 
//     return sortedEvents.filter((ev) => {
//       const matchesCategory =
//         activeCategory === "all" || categorizeEvent(ev) === activeCategory
// 
//       const matchesSearch =
//         q === "" ||
//         (ev.name && normal(ev.name).includes(q)) ||
//         (ev.location && normal(ev.location).includes(q)) ||
//         (ev.description && normal(ev.description).includes(q)) ||
//         (ev.tags && ev.tags.some((t) => normal(t).includes(q)))
// 
//       return matchesCategory && matchesSearch
//     })
//   }, [sortedEvents, appliedQuery, activeCategory])
// 
//   // counts for tabs (based on full sortedEvents)
//   const categoryCounts = React.useMemo(() => {
//     const counts = {}
//     categories.forEach((cat) => {
//       if (cat.id === "all") {
//         counts[cat.id] = sortedEvents.length
//       } else {
//         counts[cat.id] = sortedEvents.filter(
//           (e) => categorizeEvent(e) === cat.id
//         ).length
//       }
//     })
//     return counts
//   }, [sortedEvents]) // categories is static
// 
//   // keyboard: Enter applies immediately (no wait)
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       if (debounceRef.current) clearTimeout(debounceRef.current)
//       setAppliedQuery(query.trim())
//       // optionally blur to indicate apply
//       inputRef.current?.blur()
//     }
//     if (e.key === "Escape") {
//       setQuery("")
//       setAppliedQuery("")
//       inputRef.current?.blur()
//     }
//   }
// 
//   // Carousel scroll functions
//   const checkScrollButtons = () => {
//     if (carouselRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
//       setCanScrollLeft(scrollLeft > 0)
//       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
//     }
//   }
// 
//   const scrollLeft = () => {
//     if (carouselRef.current) {
//       carouselRef.current.scrollBy({ left: -200, behavior: "smooth" })
//     }
//   }
// 
//   const scrollRight = () => {
//     if (carouselRef.current) {
//       carouselRef.current.scrollBy({ left: 200, behavior: "smooth" })
//     }
//   }
// 
//   // Check scroll position on mount and resize
//   useEffect(() => {
//     checkScrollButtons()
//     const handleResize = () => checkScrollButtons()
//     window.addEventListener("resize", handleResize)
//     return () => window.removeEventListener("resize", handleResize)
//   }, [])
// 
//   // Check scroll position when categories change
//   useEffect(() => {
//     setTimeout(checkScrollButtons, 100)
//   }, [categories])
// 
//   // generate fallback tags if event.tags missing (keeps EventCard behavior)
//   function generateEventTags(name, description) {
//     const allTags = {
//       hackathon: ["Hackathon", "Competition", "Innovation"],
//       workshop: ["Workshop", "Learning", "Skill Building"],
//       talk: ["Talk", "Insights", "Knowledge"],
//       networking: ["Networking", "Community", "Connection"],
//       research: ["Research", "Academic", "Publication"],
//       ui: ["Design", "UI/UX", "User Experience"],
//       git: ["Development", "Version Control", "Open Source"],
//       programming: ["Programming", "Algorithms", "Coding"],
//     }
// 
//     const text = (name + " " + description).toLowerCase()
//     const tags = []
// 
//     if (text.includes("hack")) tags.push(...allTags.hackathon)
//     if (text.includes("workshop")) tags.push(...allTags.workshop)
//     if (text.includes("talk") || text.includes("session"))
//       tags.push(...allTags.talk)
//     if (text.includes("network") || text.includes("connect"))
//       tags.push(...allTags.networking)
//     if (text.includes("research")) tags.push(...allTags.research)
//     if (text.includes("ui") || text.includes("ux") || text.includes("design"))
//       tags.push(...allTags.ui)
//     if (text.includes("git")) tags.push(...allTags.git)
//     if (
//       text.includes("programming") ||
//       text.includes("coding") ||
//       text.includes("algorithm")
//     )
//       tags.push(...allTags.programming)
// 
//     if (tags.length === 0) {
//       tags.push("Technology", "Learning", "Community")
//     }
// 
//     return [...new Set(tags)].slice(0, 3)
//   }
// 
//   return (
//     <div className="w-full max-w-6xl mx-auto px-4 py-8">
//       {/* Search bar (persistent, centered) */}
//       <div className="relative mb-6 max-w-md mx-auto">
//         <Search
//           className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//           size={18}
//         />
//         <input
//           ref={inputRef}
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={handleKeyDown}
//           placeholder="Search events by name, description, or tags..."
//           aria-label="Search events"
//           className="w-full pl-10 pr-10 py-3 rounded-full border border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-200 focus:outline-none text-slate-700 font-medium"
//         />
//         {query && (
//           <button
//             onClick={() => {
//               setQuery("")
//               setAppliedQuery("")
//               inputRef.current?.focus()
//             }}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
//             aria-label="Clear search"
//             title="Clear"
//           >
//             <X size={16} />
//           </button>
//         )}
//       </div>
// 
//       {/* Category carousel */}
//       <div className="relative mb-10">
//         {/* Left scroll button */}
//         <button
//           onClick={scrollLeft}
//           disabled={!canScrollLeft}
//           className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-slate-200 transition-all duration-200 ${
//             canScrollLeft
//               ? "text-slate-700 hover:bg-slate-50 hover:shadow-xl"
//               : "text-slate-300 cursor-not-allowed"
//           }`}
//           aria-label="Scroll categories left"
//         >
//           <ChevronLeft className="w-5 h-5" />
//         </button>
// 
//         {/* Right scroll button */}
//         <button
//           onClick={scrollRight}
//           disabled={!canScrollRight}
//           className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-slate-200 transition-all duration-200 ${
//             canScrollRight
//               ? "text-slate-700 hover:bg-slate-50 hover:shadow-xl"
//               : "text-slate-300 cursor-not-allowed"
//           }`}
//           aria-label="Scroll categories right"
//         >
//           <ChevronRight className="w-5 h-5" />
//         </button>
// 
//         {/* Scrollable categories container */}
//         <div className="px-8">
//           <div
//             ref={carouselRef}
//             className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
//             onScroll={checkScrollButtons}
//             style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//           >
//             {categories.map((category) => {
//               const Icon = category.icon
//               const isActive = activeCategory === category.id
//               const colorClasses = {
//                 blue: isActive
//                   ? "bg-blue-500 text-white shadow-blue-200"
//                   : "bg-blue-50 text-blue-700 hover:bg-blue-100",
//                 purple: isActive
//                   ? "bg-purple-500 text-white shadow-purple-200"
//                   : "bg-purple-50 text-purple-700 hover:bg-purple-100",
//                 green: isActive
//                   ? "bg-green-500 text-white shadow-green-200"
//                   : "bg-green-50 text-green-700 hover:bg-green-100",
//                 indigo: isActive
//                   ? "bg-indigo-500 text-white shadow-indigo-200"
//                   : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
//                 yellow: isActive
//                   ? "bg-yellow-500 text-white shadow-yellow-200"
//                   : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100",
//                 pink: isActive
//                   ? "bg-pink-500 text-white shadow-pink-200"
//                   : "bg-pink-50 text-pink-700 hover:bg-pink-100",
//                 cyan: isActive
//                   ? "bg-cyan-500 text-white shadow-cyan-200"
//                   : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100",
//               }
// 
//               return (
//                 <button
//                   key={category.id}
//                   onClick={() => {
//                     // toggle: clicking active will reset to all
//                     setActiveCategory((prev) =>
//                       prev === category.id ? "all" : category.id
//                     )
//                     // optional: keep focus in search input for speedy workflows
//                     inputRef.current?.focus()
//                   }}
//                   className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
//                     colorClasses[category.color]
//                   } ${isActive ? "shadow-lg transform scale-105" : "shadow-sm"}`}
//                   aria-pressed={isActive}
//                   aria-label={`Filter by ${category.name}`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   {category.name}
//                   <span className="text-xs opacity-75 bg-white/20 rounded-full px-2 py-0.5">
//                     {categoryCounts[category.id] || 0}
//                   </span>
//                 </button>
//               )
//             })}
//           </div>
//         </div>
//       </div>
// 
//       {/* Events grid */}
//       {filteredEvents.length === 0 ? (
//         <div className="text-center py-16">
//           <div className="text-6xl mb-4">🔍</div>
//           <h3 className="text-xl font-semibold text-slate-700 mb-2">
//             No events found
//           </h3>
//           <p className="text-slate-500">
//             Try adjusting your search or category
//           </p>
//         </div>
//       ) : (
//         <div className="events-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredEvents.map((event, index) => (
//             <div key={`${event.name}-${index}`} className="card-animate">
//               <EventCard
//                 event={{
//                   image:
//                     event.image ||
//                     "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
//                   title: event.name,
//                   subtitle: event.description,
//                   date: event.date,
//                   location: event.location || "BMU Campus",
//                   tags:
//                     event.tags?.length > 0
//                       ? event.tags
//                       : generateEventTags(event.name, event.description),
//                 }}
//               />
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }
import React, { useState, useEffect, useRef } from "react"
import EventCard from "./EventCard"
// import { supabase } from '../../../../../Duality/dualityFrontend/src/supabaseClient';
import {
  Calendar,
  Code,
  BookOpen,
  Users2,
  Trophy,
  Palette,
  Network,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export default function EventDisplay() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [query, setQuery] = useState("")
  const [appliedQuery, setAppliedQuery] = useState("")
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const debounceRef = useRef(null)
  const inputRef = useRef(null)
  const carouselRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Fetch past events from Supabase
  useEffect(() => {
    async function fetchPastEvents() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .lt('dateofevent', new Date().toISOString()) // Past events only
          .order('dateofevent', { ascending: false })

        if (error) throw error

        const formattedEvents = (data || []).map(event => ({
          id: event.id,
          name: event.name_event || event.name || "Event",
          description: event.description || "",
          date: event.dateofevent,
          image: event.picture || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
          location: event.location || "BMU Campus",
          tags: event.tags ? 
            (typeof event.tags === 'string' ? 
              event.tags.split(',').map(t => t.trim()).filter(Boolean) : 
              Array.isArray(event.tags) ? event.tags : []
            ) : []
        }))

        setEvents(formattedEvents)
      } catch (error) {
        console.error('Error fetching past events:', error)
        setEvents([])
      } finally {
        setLoading(false)
      }
    }

    fetchPastEvents()
  }, [])

  // make a defensively-copied sorted list
  const sortedEvents = React.useMemo(() => {
    return [...events].sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [events])

  // categories (same as your design)
  const categories = [
    { id: "all", name: "All Events", icon: Calendar, color: "blue" },
    { id: "hackathons", name: "Hackathons", icon: Code, color: "purple" },
    { id: "workshops", name: "Workshops", icon: BookOpen, color: "green" },
    { id: "research", name: "Research", icon: Users2, color: "indigo" },
    { id: "competitions", name: "Competitions", icon: Trophy, color: "yellow" },
    { id: "conferences", name: "Conferences", icon: Palette, color: "pink" },
    { id: "networking", name: "Networking", icon: Network, color: "cyan" },
  ]

  // categorize helper (same logic you used)
  const categorizeEvent = (event) => {
    const name = (event.name || "").toLowerCase()
    const description = (event.description || "").toLowerCase()

    if (name.includes("hack") || description.includes("hackathon"))
      return "hackathons"
    if (
      name.includes("workshop") ||
      description.includes("workshop") ||
      name.includes("ui/ux") ||
      name.includes("git")
    )
      return "workshops"
    if (name.includes("research") || description.includes("research"))
      return "research"
    if (
      name.includes("duality") ||
      description.includes("programming") ||
      description.includes("algorithm")
    )
      return "competitions"
    if (
      name.includes("glitch") ||
      name.includes("summit") ||
      description.includes("innovation fest")
    )
      return "conferences"
    if (
      name.includes("connect") ||
      name.includes("links") ||
      name.includes("hello world") ||
      description.includes("networking")
    )
      return "networking"
    return "other"
  }

  // debounce appliedQuery (300ms). hitting Enter sets immediately.
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setAppliedQuery(query.trim())
    }, 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  // helper: safe lowercase string for comparisons
  const normal = (s) =>
    String(s || "")
      .toLowerCase()
      .trim()

  // combined filtering: appliedQuery + activeCategory
  const filteredEvents = React.useMemo(() => {
    const q = normal(appliedQuery)

    return sortedEvents.filter((ev) => {
      const matchesCategory =
        activeCategory === "all" || categorizeEvent(ev) === activeCategory

      const matchesSearch =
        q === "" ||
        (ev.name && normal(ev.name).includes(q)) ||
        (ev.location && normal(ev.location).includes(q)) ||
        (ev.description && normal(ev.description).includes(q)) ||
        (ev.tags && ev.tags.some((t) => normal(t).includes(q)))

      return matchesCategory && matchesSearch
    })
  }, [sortedEvents, appliedQuery, activeCategory])

  // counts for tabs (based on full sortedEvents)
  const categoryCounts = React.useMemo(() => {
    const counts = {}
    categories.forEach((cat) => {
      if (cat.id === "all") {
        counts[cat.id] = sortedEvents.length
      } else {
        counts[cat.id] = sortedEvents.filter(
          (e) => categorizeEvent(e) === cat.id
        ).length
      }
    })
    return counts
  }, [sortedEvents])

  // keyboard: Enter applies immediately (no wait)
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      setAppliedQuery(query.trim())
      inputRef.current?.blur()
    }
    if (e.key === "Escape") {
      setQuery("")
      setAppliedQuery("")
      inputRef.current?.blur()
    }
  }

  // Carousel scroll functions
  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  // Check scroll position on mount and resize
  useEffect(() => {
    checkScrollButtons()
    const handleResize = () => checkScrollButtons()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Check scroll position when categories change
  useEffect(() => {
    setTimeout(checkScrollButtons, 100)
  }, [categories])

  // generate fallback tags if event.tags missing
  function generateEventTags(name, description) {
    const allTags = {
      hackathon: ["Hackathon", "Competition", "Innovation"],
      workshop: ["Workshop", "Learning", "Skill Building"],
      talk: ["Talk", "Insights", "Knowledge"],
      networking: ["Networking", "Community", "Connection"],
      research: ["Research", "Academic", "Publication"],
      ui: ["Design", "UI/UX", "User Experience"],
      git: ["Development", "Version Control", "Open Source"],
      programming: ["Programming", "Algorithms", "Coding"],
    }

    const text = (name + " " + description).toLowerCase()
    const tags = []

    if (text.includes("hack")) tags.push(...allTags.hackathon)
    if (text.includes("workshop")) tags.push(...allTags.workshop)
    if (text.includes("talk") || text.includes("session"))
      tags.push(...allTags.talk)
    if (text.includes("network") || text.includes("connect"))
      tags.push(...allTags.networking)
    if (text.includes("research")) tags.push(...allTags.research)
    if (text.includes("ui") || text.includes("ux") || text.includes("design"))
      tags.push(...allTags.ui)
    if (text.includes("git")) tags.push(...allTags.git)
    if (
      text.includes("programming") ||
      text.includes("coding") ||
      text.includes("algorithm")
    )
      tags.push(...allTags.programming)

    if (tags.length === 0) {
      tags.push("Technology", "Learning", "Community")
    }

    return [...new Set(tags)].slice(0, 3)
  }

  if (loading) {
    return (
      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">Loading events...</h3>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Search bar (persistent, centered) */}
      <div className="relative mb-6 max-w-md mx-auto">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search events by name, description, or tags..."
          aria-label="Search events"
          className="w-full pl-10 pr-10 py-3 rounded-full border border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-200 focus:outline-none text-slate-700 font-medium"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("")
              setAppliedQuery("")
              inputRef.current?.focus()
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
            aria-label="Clear search"
            title="Clear"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category carousel */}
      <div className="relative mb-10">
        {/* Left scroll button */}
        <button
          onClick={scrollLeft}
          disabled={!canScrollLeft}
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-slate-200 transition-all duration-200 ${
            canScrollLeft
              ? "text-slate-700 hover:bg-slate-50 hover:shadow-xl"
              : "text-slate-300 cursor-not-allowed"
          }`}
          aria-label="Scroll categories left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right scroll button */}
        <button
          onClick={scrollRight}
          disabled={!canScrollRight}
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-slate-200 transition-all duration-200 ${
            canScrollRight
              ? "text-slate-700 hover:bg-slate-50 hover:shadow-xl"
              : "text-slate-300 cursor-not-allowed"
          }`}
          aria-label="Scroll categories right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scrollable categories container */}
        <div className="px-8">
          <div
            ref={carouselRef}
            className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
            onScroll={checkScrollButtons}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((category) => {
              const Icon = category.icon
              const isActive = activeCategory === category.id
              const colorClasses = {
                blue: isActive
                  ? "bg-blue-500 text-white shadow-blue-200"
                  : "bg-blue-50 text-blue-700 hover:bg-blue-100",
                purple: isActive
                  ? "bg-purple-500 text-white shadow-purple-200"
                  : "bg-purple-50 text-purple-700 hover:bg-purple-100",
                green: isActive
                  ? "bg-green-500 text-white shadow-green-200"
                  : "bg-green-50 text-green-700 hover:bg-green-100",
                indigo: isActive
                  ? "bg-indigo-500 text-white shadow-indigo-200"
                  : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
                yellow: isActive
                  ? "bg-yellow-500 text-white shadow-yellow-200"
                  : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100",
                pink: isActive
                  ? "bg-pink-500 text-white shadow-pink-200"
                  : "bg-pink-50 text-pink-700 hover:bg-pink-100",
                cyan: isActive
                  ? "bg-cyan-500 text-white shadow-cyan-200"
                  : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100",
              }

              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory((prev) =>
                      prev === category.id ? "all" : category.id
                    )
                    inputRef.current?.focus()
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                    colorClasses[category.color]
                  } ${isActive ? "shadow-lg transform scale-105" : "shadow-sm"}`}
                  aria-pressed={isActive}
                  aria-label={`Filter by ${category.name}`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                  <span className="text-xs opacity-75 bg-white/20 rounded-full px-2 py-0.5">
                    {categoryCounts[category.id] || 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Events grid */}
      {loading ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">Loading events...</h3>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">
            No events found
          </h3>
          <p className="text-slate-500">
            Try adjusting your search or category
          </p>
        </div>
      ) : (
        <div className="events-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event, index) => (
            <div key={`${event.id}-${index}`} className="card-animate">
              <EventCard
                event={{
                  image: event.image,
                  title: event.name,
                  subtitle: event.description,
                  date: event.date,
                  location: event.location,
                  tags: event.tags?.length > 0 ? event.tags : generateEventTags(event.name, event.description),
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}