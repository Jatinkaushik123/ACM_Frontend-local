// import React, { useState } from 'react';
// import { events } from '../../../data/events';
// import { Calendar, MapPin, Users, ArrowRight, Code, Users2, BookOpen, Trophy, Palette, Network } from 'lucide-react';
//
// function EventUpcoming() {
//     const [activeCategory, setActiveCategory] = useState('all');
//
//     const featuredEvent = events.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
//
//     const formatDate = (dateStr) => {
//         const date = new Date(dateStr);
//         return date.toLocaleDateString('en-US', {
//             weekday: 'long',
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric'
//         });
//     };
//
//     // Categorize events based on their type
//     const categorizeEvent = (event) => {
//         const name = event.name.toLowerCase();
//         const description = event.description.toLowerCase();
//
//         if (name.includes('hack') || description.includes('hackathon')) return 'hackathons';
//         if (name.includes('workshop') || description.includes('workshop') || name.includes('ui/ux') || name.includes('git')) return 'workshops';
//         if (name.includes('research') || description.includes('research')) return 'research';
//         if (name.includes('duality') || description.includes('programming') || description.includes('algorithm')) return 'competitions';
//         if (name.includes('glitch') || name.includes('summit') || description.includes('innovation fest')) return 'conferences';
//         if (name.includes('connect') || name.includes('links') || name.includes('hello world') || description.includes('networking')) return 'networking';
//         return 'other';
//     };
//
//     const categories = [
//         { id: 'all', name: 'All Events', icon: Calendar, color: 'blue' },
//         { id: 'hackathons', name: 'Hackathons', icon: Code, color: 'purple' },
//         { id: 'workshops', name: 'Workshops', icon: BookOpen, color: 'green' },
//         { id: 'research', name: 'Research', icon: Users2, color: 'indigo' },
//         { id: 'competitions', name: 'Competitions', icon: Trophy, color: 'yellow' },
//         { id: 'conferences', name: 'Conferences', icon: Palette, color: 'pink' },
//         { id: 'networking', name: 'Networking', icon: Network, color: 'cyan' },
//     ];
//
//     const getEventsByCategory = (category) => {
//         if (category === 'all') return events;
//         return events.filter(event => categorizeEvent(event) === category);
//     };
//
//     const filteredEvents = getEventsByCategory(activeCategory);
//     const currentCategoryEvents = filteredEvents.slice(0, 6); // Show first 6 events for each category
//
//     return (
//       <div className="relative">
//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
//             <Calendar className="w-4 h-4" />
//             Featured Event
//           </div>
//           <h2 className="text-3xl font-bold text-slate-900">
//             Latest Highlight
//           </h2>
//         </div>
//
//         {/* Featured Event Card */}
//         <div className="relative overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-200/50 mb-16">
//           <div className="flex flex-col lg:flex-row">
//             {/* Image Section */}
//             <div className="lg:w-1/2 relative">
//               <div className="h-full min-h-[400px] lg:min-h-[500px] overflow-hidden">
//                 <img
//                   src={
//                     featuredEvent.image ||
//                     "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format"
//                   }
//                   alt={featuredEvent.name}
//                   className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
//                   onError={(e) => {
//                     e.target.src =
//                       "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format"
//                   }}
//                 />
//               </div>
//
//               {/* Overlay gradient */}
//               <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:bg-gradient-to-t lg:from-transparent lg:to-black/10" />
//
//               {/* Status badge */}
//               <div className="absolute top-6 left-6">
//                 <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2">
//                   <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
//                   Recent Event
//                 </div>
//               </div>
//             </div>
//
//             {/* Content Section */}
//             <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
//               {/* Event Title */}
//               <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 leading-tight">
//                 {featuredEvent.name}
//               </h1>
//
//               {/* Event Description */}
//               <p className="text-slate-600 text-lg leading-relaxed mb-8">
//                 {featuredEvent.description}
//               </p>
//
//               {/* Event Details */}
//               <div className="space-y-3 mb-8">
//                 <div className="flex items-center gap-3 text-slate-700">
//                   <Calendar className="w-5 h-5 text-blue-500" />
//                   <span className="font-medium">
//                     {formatDate(featuredEvent.date)}
//                   </span>
//                 </div>
//
//                 <div className="flex items-center gap-3 text-slate-700">
//                   <MapPin className="w-5 h-5 text-blue-500" />
//                   <span className="font-medium">{featuredEvent.location || "BMU Campus"}</span>
//                 </div>
//
//                 <div className="flex items-center gap-3 text-slate-700">
//                   <Users className="w-5 h-5 text-blue-500" />
//                   <span className="font-medium">Open to All Students</span>
//                 </div>
//               </div>
//
//               {/* Action Buttons */}
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98]">
//                   RSVP Now
//                   <ArrowRight className="w-5 h-5" />
//                 </button>
//
//                 <button className="flex-1 bg-white hover:bg-slate-50 text-slate-900 font-semibold py-4 px-6 rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all duration-200 focus:ring-4 focus:ring-slate-200">
//                   View Gallery
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
// }
//
// export default EventUpcoming;


import React, { useState, useEffect } from 'react';
// import { supabase } from '../../../../../Duality/dualityFrontend/src/supabaseClient';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

function EventUpcoming() {
    const [featuredEvent, setFeaturedEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        async function fetchUpcomingEvent() {
            try {
                setLoading(true);
                const { data: events, error } = await supabase
                    .from('events')
                    .select('*')
                    .gte('dateofevent', new Date().toISOString()) // Future events only
                    .order('dateofevent', { ascending: true })
                    .limit(1);

                if (error) throw error;

                if (events && events.length > 0) {
                    setFeaturedEvent({
                        ...events[0],
                        date: events[0].dateofevent,
                        name: events[0].name_event || events[0].name || "Upcoming Event",
                        description: events[0].description || "Join us for our next amazing event!",
                        image: events[0].picture || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
                        location: events[0].location || "BMU Campus"
                    });
                } else {
                    // Fallback if no upcoming events
                    setFeaturedEvent({
                        name: "Upcoming Event",
                        description: "Join us for our next amazing event!",
                        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Next week
                        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
                        location: "BMU Campus"
                    });
                }
            } catch (error) {
                console.error('Error fetching upcoming event:', error);
                // Fallback
                setFeaturedEvent({
                    name: "Upcoming Event",
                    description: "Join us for our next amazing event!",
                    date: new Date().toISOString(),
                    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
                    location: "BMU Campus"
                });
            } finally {
                setLoading(false);
            }
        }

        fetchUpcomingEvent();
    }, []);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { 
            weekday: 'long',
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    if (loading) {
        return (
            <div className="relative">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                        <Calendar className="w-4 h-4" />
                        Featured Event
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900">Latest Highlight</h2>
                </div>
                <div className="flex items-center justify-center h-[600px]">
                    <div className="text-lg text-slate-500">Loading featured event...</div>
                </div>
            </div>
        );
    }

    return (
      <div className="relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            Featured Event
          </div>
          <h2 className="text-3xl font-bold text-slate-900">
            Latest Highlight
          </h2>
        </div>

        {/* Featured Event Card */}
        <div className="relative overflow-hidden bg-white rounded-3xl shadow-xl border border-slate-200/50 mb-16">
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/2 relative">
              <div className="h-full min-h-[400px] lg:min-h-[500px] overflow-hidden">
                <img
                  src={featuredEvent.image}
                  alt={featuredEvent.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format"
                  }}
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:bg-gradient-to-t lg:from-transparent lg:to-black/10" />

              {/* Status badge */}
              <div className="absolute top-6 left-6">
                <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Upcoming Event
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              {/* Event Title */}
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                {featuredEvent.name}
              </h1>

              {/* Event Description */}
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {featuredEvent.description}
              </p>

              {/* Event Details */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-slate-700">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">
                    {formatDate(featuredEvent.date)}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-slate-700">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">{featuredEvent.location}</span>
                </div>

                <div className="flex items-center gap-3 text-slate-700">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Open to All Students</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98]">
                  RSVP Now
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="flex-1 bg-white hover:bg-slate-50 text-slate-900 font-semibold py-4 px-6 rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all duration-200 focus:ring-4 focus:ring-slate-200">
                  View Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default EventUpcoming;