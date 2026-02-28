import React, { useState } from 'react';
import { Calendar, PlayCircle, ArrowRight, Video } from 'lucide-react';

const Webinars = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const recordedSessions = [
        {
            badge: "PRELIMS",
            badgeColor: "bg-emerald-600",
            title: "Decoding CSAT: Quant & Reasoning Simplified",
            stats: "Uploaded 2 days ago • 1.2k views",
            duration: "1h 20m",
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop",
            category: "Prelims"
        },
        {
            badge: "MAINS",
            badgeColor: "bg-orange-600",
            title: "GS Paper 1: Master the Art of Answer Writing",
            stats: "Uploaded 1 week ago • 3.5k views",
            duration: "58:30",
            img: "https://images.unsplash.com/photo-1454165833767-027ffea9e77b?q=80&w=2070&auto=format&fit=crop",
            category: "Mains"
        },
        {
            badge: "INTERVIEW",
            badgeColor: "bg-indigo-600",
            title: "Mock Interview: Handling Pressure in the DAF",
            stats: "Uploaded 2 weeks ago • 800 views",
            duration: "45:15",
            img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2070&auto=format&fit=crop",
            category: "Interview"
        },
        {
            badge: "SUBJECT SPECIFIC",
            badgeColor: "bg-blue-600",
            title: "Public Administration: High Yield Topics",
            stats: "Uploaded 1 month ago • 2.1k views",
            duration: "1h 10m",
            img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
            category: "Subject Specific"
        }
    ];

    const filteredSessions = activeFilter === 'All'
        ? recordedSessions
        : recordedSessions.filter(s => s.category === activeFilter);

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
            {/* Hero Section Container */}
            <div className="max-w-[1200px] mx-auto px-4 pt-12 pb-8">
                <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row mb-16">
                    {/* Image Side */}
                    <div className="w-full md:w-1/2 relative h-[300px] md:h-auto overflow-hidden bg-slate-900">
                        <img
                            src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=2070&auto=format&fit=crop"
                            alt="Strategy Webinars"
                            className="w-full h-full object-cover object-center opacity-70 contrast-105 saturate-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#195ed8]/10"></div>
                    </div>

                    {/* Content Side */}
                    <div className="p-10 md:p-14 md:w-1/2 flex flex-col justify-center">
                        <div className="mb-6">
                            <span className="bg-blue-50 text-[#195ed8] font-bold text-[0.65rem] px-3 py-1.5 rounded uppercase tracking-widest inline-block border border-blue-100">Live & On-Demand</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0b1120] mb-6 leading-tight tracking-tight">
                            Expert Strategy Webinars
                        </h1>
                        <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                            Learn from the best to ace your IAS preparation with proven
                            strategies, topper secrets, and real-time guidance.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => alert("Redirecting to full webinar schedule...")}
                                className="bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold py-3.5 px-8 rounded-lg shadow-sm transition-colors text-sm active:scale-95"
                            >
                                View Schedule
                            </button>
                            <button
                                onClick={() => alert("Launching trailer preview...")}
                                className="bg-white hover:bg-slate-50 text-[#0b1120] font-bold py-3.5 px-8 rounded-lg shadow-sm border border-slate-200 transition-colors text-sm flex items-center gap-2 active:scale-95"
                            >
                                <PlayCircle size={18} className="text-[#195ed8]" /> Watch Trailer
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-20">
                {/* Upcoming Live Webinars */}
                <section>
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-3xl font-bold text-[#0b1120] tracking-tight">Upcoming Live Webinars</h2>
                        <button className="text-[#195ed8] font-semibold text-sm hover:underline flex items-center gap-1 group">
                            See All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Live Webinar Card 1 */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow">
                            <div className="w-full sm:w-2/5 aspect-[4/3] bg-slate-900 rounded-xl overflow-hidden shrink-0 border border-slate-100 relative group cursor-pointer">
                                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" alt="Ethics Strategy" className="w-full h-full object-cover object-center opacity-70 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors"></div>
                            </div>
                            <div className="flex flex-col flex-1 py-1">
                                <div className="mb-3">
                                    <span className="text-rose-600 font-bold text-[0.65rem] border border-rose-100 bg-rose-50 px-2 py-0.5 rounded inline-flex items-center gap-1.5 uppercase tracking-wider">
                                        <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse"></span> Live Soon
                                    </span>
                                </div>
                                <h3 className="font-bold text-[#0b1120] text-xl leading-tight mb-2 hover:text-[#195ed8] transition-colors cursor-pointer">Ethics Strategy for Mains 2024</h3>
                                <p className="text-slate-500 text-sm flex items-center gap-2 mb-6 font-medium">
                                    <Calendar size={16} className="text-slate-400" /> Oct 25, 2023 | 05:00 PM IST
                                </p>
                                <button
                                    onClick={() => alert("Registration successful for '" + "Ethics Strategy for Mains 2024" + "'. Confirmation sent to your email.")}
                                    className="w-full bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm mt-auto shadow-sm active:scale-95"
                                >
                                    <Video size={16} /> Register Now
                                </button>
                            </div>
                        </div>

                        {/* Live Webinar Card 2 */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow">
                            <div className="w-full sm:w-2/5 aspect-[4/3] bg-emerald-800 p-6 rounded-xl overflow-hidden shrink-0 flex items-center justify-center relative shadow-inner cursor-pointer group">
                                <div className="w-32 h-32 bg-emerald-600 rounded-full blur-2xl absolute opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                                <h4 className="text-emerald-50 font-black text-center z-10 leading-snug drop-shadow-md text-xl tracking-wide uppercase">Current<br />Affairs</h4>
                            </div>
                            <div className="flex flex-col flex-1 py-1">
                                <div className="mb-3">
                                    <span className="text-amber-600 font-bold text-[0.65rem] border border-amber-100 bg-amber-50 px-2 py-0.5 rounded inline-flex items-center gap-1.5 uppercase tracking-wider">
                                        Limited Seats
                                    </span>
                                </div>
                                <h3 className="font-bold text-[#0b1120] text-xl leading-tight mb-2 hover:text-[#195ed8] transition-colors cursor-pointer">Current Affairs Mastery</h3>
                                <p className="text-slate-500 text-sm flex items-center gap-2 mb-6 font-medium">
                                    <Calendar size={16} className="text-slate-400" /> Oct 28, 2023 | 11:00 AM IST
                                </p>
                                <button
                                    onClick={() => alert("Registration successful for '" + "Current Affairs Mastery" + "'. Confirmation sent to your email.")}
                                    className="w-full bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm mt-auto shadow-sm active:scale-95"
                                >
                                    <Video size={16} /> Register Now
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recorded Sessions Library */}
                <section>
                    <div className="mb-10 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#0b1120] tracking-tight mb-4">Recorded Sessions Library</h2>
                        {/* Filters */}
                        <div className="flex flex-wrap justify-center gap-2.5">
                            {['All', 'Prelims', 'Mains', 'Interview', 'Subject Specific'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`${activeFilter === filter ? 'bg-[#195ed8] text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'} border font-bold text-sm px-6 py-2.5 rounded shadow-sm transition-all active:scale-95`}
                                >
                                    {filter === 'All' ? 'All Sessions' : filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 border-t border-slate-100 pt-10">
                        {filteredSessions.length > 0 ? (
                            filteredSessions.map((video, idx) => (
                                <RecordedVideoCard
                                    key={idx}
                                    {...video}
                                />
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center text-slate-400 font-medium">
                                No sessions found in this category. Check back later!
                            </div>
                        )}
                    </div>
                </section>

                {/* Newsletter CTA */}
                <div className="bg-[#0b1120] rounded-[2rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#195ed8]/20 to-transparent"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl font-extrabold text-white mb-4 tracking-tight">Never miss a critical strategy update</h2>
                        <p className="text-slate-400 mb-10 mx-auto text-lg leading-relaxed">
                            Get notified about upcoming live sessions, exclusive PDF resources, and topper interviews delivered directly to your inbox.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                            <input type="email" placeholder="Enter your email" className="w-full px-5 py-3.5 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-[#195ed8] font-medium transition-all shadow-inner bg-slate-800 text-white placeholder:text-slate-500" required />
                            <button type="submit" className="bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold px-8 py-3.5 rounded-lg whitespace-nowrap shadow-sm transition-colors text-sm">
                                Subscribe Now
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </div >
    );
};

const RecordedVideoCard = ({ badge, badgeColor, title, stats, duration, img }) => (
    <div className="group cursor-pointer flex flex-col">
        <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden relative mb-5 shadow-sm border border-slate-100">
            <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 contrast-105 saturate-100" />
            <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/20 transition-colors"></div>
            {/* Play Overlay icon on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <PlayCircle size={60} className="text-white drop-shadow-lg" strokeWidth={1.5} />
            </div>

            <div className={`absolute top-3 left-3 ${badgeColor} text-white text-[0.6rem] font-bold px-2 py-0.5 rounded uppercase tracking-widest shadow-sm`}>
                {badge}
            </div>
            <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[0.7rem] font-bold px-2 py-1 rounded backdrop-blur-sm">
                {duration}
            </div>
        </div>
        <h3 className="font-bold text-[#0b1120] leading-tight mb-2 group-hover:text-[#195ed8] transition-colors text-lg">{title}</h3>
        <p className="text-slate-500 text-sm font-medium">{stats}</p>
    </div>
);

export default Webinars;
