import React from 'react';
import { Calendar, PenTool, Video, BookOpen, ArrowRight } from 'lucide-react';

const ResourcesHub = () => {
    return (
        <div className="bg-slate-50 min-h-screen pt-16 pb-24">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Header Options */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-[2.75rem] font-extrabold text-[#0b1120] mb-4 tracking-tight">Resources Hub</h1>
                    <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
                        Master the civil services exam with our curated collection of preparation material, strategy guides, and daily updates.
                    </p>
                </div>

                {/* 4 Main Link Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    <ResourceCard
                        icon={<Calendar className="text-slate-700" size={22} />}
                        title="Daily Current Affairs"
                        desc="The most relevant news curated for UPSC aspirants."
                        link="/open-resources"
                    />
                    <ResourceCard
                        icon={<PenTool className="text-slate-700" size={22} />}
                        title="Mains Writing"
                        desc="Practice questions and model answers for GS papers."
                        link="/open-resources"
                    />
                    <ResourceCard
                        icon={<Video className="text-slate-700" size={22} />}
                        title="Strategy Webinars"
                        desc="Expert advice on preparation and exam management."
                        link="/open-resources"
                    />
                    <ResourceCard
                        icon={<BookOpen className="text-slate-700" size={22} />}
                        title="UPSC Booklist"
                        desc="Standard reference books for Prelims and Mains."
                        link="/open-resources"
                    />
                </div>

                {/* Latest Resources Horizon Row */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-[#0b1120]">Latest Resources</h2>
                        <button className="text-[#195ed8] font-bold text-sm hover:underline flex items-center gap-1 group">
                            View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <LatestCard
                            badge="NEWS"
                            title="Weekly News Roundup"
                            desc="A consolidated summary of this week's essential current affairs for UPSC."
                            img="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop"
                            imgPosition="object-center"
                        />
                        <LatestCard
                            badge="MAINS"
                            title="Geography Mains Guide"
                            desc="Deep dive into answer writing structures for Geography optional paper."
                            img="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop"
                            imgPosition="object-center"
                        />
                        <LatestCard
                            badge="STRATEGY"
                            title="Prelims Strategy 2024"
                            desc="100-day roadmap to clear the preliminary examination with confidence."
                            img="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop"
                            imgPosition="object-center"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

const ResourceCard = ({ icon, title, desc, link }) => (
    <a href={link} className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-200 transition-all group flex flex-col h-full cursor-pointer">
        <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-blue-50 transition-colors">
            {icon}
        </div>
        <h3 className="font-bold text-[#0b1120] text-lg mb-2 leading-snug">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </a>
);

const LatestCard = ({ badge, title, desc, img, imgPosition }) => (
    <div className="group cursor-pointer flex flex-col">
        <div className="aspect-[16/10] bg-slate-900 rounded-2xl overflow-hidden relative mb-4 border border-slate-200 shadow-sm">
            <img src={img} alt={title} className={`w-full h-full object-cover ${imgPosition} opacity-90 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700`} />
            <div className="absolute top-4 right-4 bg-[#195ed8] text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider shadow-sm">
                {badge}
            </div>
        </div>
        <h3 className="font-bold text-[#0b1120] leading-tight mb-2 group-hover:text-[#195ed8] transition-colors">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
);

export default ResourcesHub;
