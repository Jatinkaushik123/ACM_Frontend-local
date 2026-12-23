import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../../supabaseClient';
import { Calendar, MapPin } from 'lucide-react';
import fallbackImage from '../../../assets/events.jpg';

function EventHighlight() {
    const [featuredEvent, setFeaturedEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLatestPastEvent() {
            try {
                const { data: events, error } = await supabase
                    .from('events')
                    .select('*')
                    .lt('dateofevent', new Date().toISOString())
                    .order('dateofevent', { ascending: false })
                    .limit(1);

                if (error) throw error;

                const latestEvent = events?.[0];
                if (latestEvent) {
                    setFeaturedEvent({
                        date: latestEvent.dateofevent,
                        name: latestEvent.name_event || latestEvent.name || "Event",
                        description: latestEvent.description,
                        image: latestEvent.picture || fallbackImage,
                        location: latestEvent.location || "BMU Campus"
                    });
                }
            } catch (error) {
                console.error('Error fetching latest event highlight:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchLatestPastEvent();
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

    return (
      <div className="relative">
        {/* Section Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            Featured Event
          </div>
          <h2 className="text-3xl font-bold text-slate-900">
            Latest Highlight
          </h2>
        </div>

        {/* Featured Event Card */}
        {loading || !featuredEvent ? (
          <p role="status" className="text-center text-lg text-slate-500">
            {loading ? "Loading featured event..." : "No event highlight available."}
          </p>
        ) : (
          <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200/50 bg-white shadow-xl md:max-w-3xl">
            <div className="grid md:grid-cols-[2fr_3fr]">
              {/* Image Section */}
              <div className="relative h-52 overflow-hidden sm:h-56 md:h-auto">
                <img
                  src={featuredEvent.image}
                  alt={featuredEvent.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    if (e.currentTarget.getAttribute('src') !== fallbackImage) {
                      e.currentTarget.src = fallbackImage;
                    }
                  }}
                />
              </div>

              {/* Content Section */}
              <div className="flex flex-col justify-center p-5 sm:p-6 md:p-7">
                {/* Event Title */}
                <h3 className="mb-2 text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
                  {featuredEvent.name}
                </h3>

                {/* Event Description */}
                {featuredEvent.description && (
                  <p className="mb-4 text-sm leading-relaxed text-slate-600 md:text-base">
                    {featuredEvent.description}
                  </p>
                )}

                {/* Event Details */}
                <div className="mb-4 space-y-2 text-sm">
                  <div className="flex items-center gap-3 text-slate-700">
                    <Calendar className="h-4 w-4 shrink-0 text-blue-500" />
                    <span className="font-medium">
                      {formatDate(featuredEvent.date)}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                    <span className="font-medium">{featuredEvent.location}</span>
                  </div>
                </div>

                <Link to="/gallery" className="self-start rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:ring-4 focus:ring-slate-200">
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    )
}

export default EventHighlight;
