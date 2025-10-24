import { Users, Calendar, Trophy, Lightbulb, ArrowRight } from "lucide-react";

function AboutEvent() {
    return (
        <section className="relative bg-slate-50 rounded-3xl p-8 md:p-12 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.3),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.3),transparent_50%)]" />
            </div>

            <div className="relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Why Join ACM BMU Events?
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Our events are designed to bridge the gap between academic learning and industry requirements, 
                        fostering innovation and professional growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <FeatureCard 
                        icon={Trophy}
                        title="Competitive Edge"
                        description="Participate in hackathons and coding competitions that challenge your skills and creativity."
                    />
                    <FeatureCard 
                        icon={Lightbulb}
                        title="Innovation Focus"
                        description="Explore cutting-edge technologies and innovative solutions to real-world problems."
                    />
                    <FeatureCard 
                        icon={Users}
                        title="Network Building"
                        description="Connect with industry professionals, alumni, and fellow students passionate about technology."
                    />
                    <FeatureCard 
                        icon={Calendar}
                        title="Regular Learning"
                        description="Attend workshops, seminars, and talks throughout the academic year."
                    />
                </div>

                <div className="text-center">
                    <button className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98]">
                        Join Our Community
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    )
}

function FeatureCard({ icon: Icon, title, description }) {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
            <div className="bg-slate-100 group-hover:bg-slate-200 rounded-xl w-12 h-12 flex items-center justify-center mb-4 transition-colors duration-300">
                <Icon className="w-6 h-6 text-slate-700" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
        </div>
    );
}

export default AboutEvent;
