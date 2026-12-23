import React from "react"
import "../Events/Events.css"
import AboutEvent from "../../components/Events/eventsPage/AboutEvent"
import EventDisplay from "../../components/Events/eventsPage/EventDisplay"
import EventHighlight from "../../components/Events/eventsPage/EventHighlight"
import { Calendar, Users, Trophy, Lightbulb } from "lucide-react"

export default function Events() {
  return (
    <>
      {/* HERO SECTION */}
      <header className="relative" style={{ backgroundColor: "white" }}>
        <HeroSection />
      </header>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Featured Event */}
        <section className="mt-16 mb-20">
          <EventHighlight />
        </section>

        {/* Events Section Header */}
        <section className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 ">
            Past Events
          </h2>
          {/* <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore our journey through innovative workshops, hackathons, and
            networking sessions
          </p> */}
        </section>

        {/* Events Grid (includes its own search + tabs) */}
        <main className="mb-20">
          <EventDisplay />
        </main>

        {/* About Section */}
        <aside className="mb-24">
          <AboutEvent />
        </aside>
      </div>
    </>
  )
}

/* Hero Section */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 mx-6 sm:mx-10 lg:mx-12 mt-6 rounded-3xl">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.05)_50%,transparent_75%)] animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.1),transparent_50%)]" />
      </div>

      <div className="relative z-10 px-8 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-white/90 font-medium border border-white/20 mb-8">
            <Calendar className="w-4 h-4" />
            Events & Workshops
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Empowering Tech
            <span className="block text-blue-300">Innovation</span>
          </h1>

          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join ACM BMU in shaping the future through cutting-edge workshops,
            competitive programming, and industry connections.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <MetricCard icon={Trophy} value="15+" label="Events Hosted" />
            <MetricCard icon={Users} value="500+" label="Participants" />
            <MetricCard icon={Lightbulb} value="10+" label="Workshops" />
            <MetricCard icon={Calendar} value="24/7" label="Community" />
          </div>
        </div>
      </div>
    </section>
  )
}

function MetricCard({ icon: Icon, value, label }) {
  return (
    <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
      <Icon className="w-8 h-8 text-blue-300 mb-3 mx-auto" />
      <div className="text-2xl md:text-3xl font-bold text-white mb-1">
        {value}
      </div>
      <div className="text-sm text-white/70 font-medium">{label}</div>
    </div>
  )
}
