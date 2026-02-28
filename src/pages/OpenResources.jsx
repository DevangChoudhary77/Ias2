import React, { useState } from 'react';
import { Download, FileText, Play, Book, Search, ChevronRight, CheckCircle2, Award, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const OpenResources = () => {
    const [activeTab, setActiveTab] = useState('pdfs');

    return (
        <div className="bg-slate-50 min-h-screen pb-24">

            {/* Blue Hero Header */}
            <div className="bg-slate-900 pt-16 pb-12 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2070&auto=format&fit=crop" alt="Library Background" className="w-full h-full object-cover object-center opacity-60 contrast-105 saturate-100 scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/80 via-[#0b1120]/20 to-transparent"></div>
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl z-0"></div>

                <div className="container mx-auto px-4 max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-white max-w-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Book className="text-blue-200" size={32} />
                            <h1 className="text-4xl md:text-[2.75rem] font-extrabold tracking-tight">Open Resources</h1>
                        </div>
                        <p className="text-blue-100 text-lg leading-relaxed mb-8">
                            Free, high-quality study material updated daily. Access current affairs, mains practice questions, and expert webinars to boost your UPSC prep.
                        </p>

                        {/* Toggle Buttons */}
                        <div className="inline-flex bg-black/20 backdrop-blur-sm p-1.5 rounded-xl">
                            <button
                                onClick={() => setActiveTab('pdfs')}
                                className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-colors ${activeTab === 'pdfs' ? 'bg-white text-[#195ed8] shadow-md' : 'text-blue-100 hover:text-white'}`}
                            >
                                Daily PDFs
                            </button>
                            <button
                                onClick={() => setActiveTab('sessions')}
                                className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-colors ${activeTab === 'sessions' ? 'bg-white text-[#195ed8] shadow-md' : 'text-blue-100 hover:text-white'}`}
                            >
                                Live Sessions
                            </button>
                        </div>
                    </div>

                    {/* Right Graphic/Search */}
                    <div className="w-full md:w-auto">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-2xl flex items-center w-full md:w-80 shadow-xl">
                            <Search className="text-blue-200 ml-3 mr-2" size={20} />
                            <input
                                type="text"
                                placeholder="Search resources..."
                                onKeyDown={(e) => e.key === 'Enter' && alert(`Searching resources for "${e.target.value}"...`)}
                                className="bg-transparent border-none text-white placeholder-blue-200 focus:outline-none w-full py-2"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="container mx-auto px-4 max-w-7xl mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

                    {/* Left Column (Main Content) - roughly 2/3 width */}
                    <div className="lg:col-span-2 flex flex-col gap-10">

                        {/* Daily Current Affairs PDFs */}
                        <section>
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-[#0b1120] mb-1">Daily Current Affairs</h2>
                                    <p className="text-slate-500 text-sm">Comprehensive news analysis for Prelims & Mains.</p>
                                </div>
                                <button
                                    onClick={() => alert("Opening Current Affairs archives...")}
                                    className="text-[#195ed8] text-sm font-bold hover:underline flex items-center gap-1 active:translate-x-1 transition-all"
                                >
                                    View Archives <ChevronRight size={16} />
                                </button>
                            </div>

                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
                                <PdfRow date="Oct 24, 2023" title="Comprehensive News Analysis - The Hindu & Indian Express" size="2.4 MB" isNew />
                                <PdfRow date="Oct 23, 2023" title="Important Editorials Summary & Static Linkage" size="1.8 MB" />
                                <PdfRow date="Oct 22, 2023" title="Weekly Science & Tech Roundup (Prelims Special)" size="3.1 MB" />
                                <PdfRow date="Oct 21, 2023" title="Economy Concepts Explained: Current Trends" size="2.2 MB" />
                            </div>
                        </section>

                        {/* Mains Answer Writing Prompt */}
                        <section>
                            <div className="flex items-center gap-2 mb-6">
                                <FileText className="text-[#195ed8]" size={24} />
                                <h2 className="text-2xl font-bold text-[#0b1120]">Mains Daily Prompt</h2>
                            </div>

                            <div className="bg-white rounded-3xl border border-[#195ed8] shadow-lg shadow-blue-900/5 p-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-2 h-full bg-[#195ed8]"></div>

                                <span className="bg-blue-50 text-[#195ed8] text-[0.65rem] font-bold px-2 py-1 rounded w-max uppercase tracking-wider mb-4 block">Today's Challenge • GS Paper 2</span>

                                <h3 className="text-xl font-bold text-[#0b1120] mb-4 leading-relaxed">
                                    "Examine the role of the Election Commission of India in ensuring free and fair elections. What are the recent reforms proposed to strengthen its independence?"
                                </h3>

                                <div className="flex gap-4 text-xs font-bold text-slate-500 uppercase tracking-wide mb-6">
                                    <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-[#195ed8]" /> 250 Words</span>
                                    <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-[#195ed8]" /> 15 Marks</span>
                                </div>

                                <textarea
                                    rows="6"
                                    placeholder="Type your answer here or paste a link to your scanned handwritten copy for peer review..."
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#195ed8]/20 focus:border-[#195ed8] focus:bg-white transition-all resize-none mb-4"
                                ></textarea>

                                <div className="flex justify-between items-center">
                                    <button
                                        onClick={() => alert("Model answer unlocked! This will be saved to your dashboard.")}
                                        className="text-slate-500 hover:text-[#0b1120] text-sm font-bold flex items-center gap-2 transition-colors active:scale-95"
                                    >
                                        View Model Answer
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            const textarea = e.target.closest('div.bg-white').querySelector('textarea');
                                            if (textarea.value.trim().length < 20) {
                                                alert("Please provide a more substantial answer before submitting.");
                                                return;
                                            }
                                            alert("Answer submitted successfully! Our mentors will review it within 48 hours.");
                                            textarea.value = "";
                                        }}
                                        className="bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold px-6 py-2.5 rounded-lg transition-colors shadow-sm text-sm active:scale-95"
                                    >
                                        Submit Answer
                                    </button>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column (Sidebars) - roughly 1/3 width */}
                    <div className="flex flex-col gap-8">

                        {/* Recommended Booklist Sidebar */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8">
                            <h3 className="text-lg font-bold text-[#0b1120] mb-6 flex items-center gap-2">
                                <BookOpen className="text-amber-500" size={20} />
                                Recommended Books
                            </h3>

                            <div className="space-y-6">
                                <BookSidebarItem
                                    img="/bg-emblem.jpg"
                                    title="Indian Polity"
                                    author="M. Laxmikanth"
                                    tag="GS Paper 2"
                                />
                                <BookSidebarItem
                                    img="/bg-lbsnaa.jpg"
                                    title="Modern Indian History"
                                    author="Spectrum"
                                    tag="GS Paper 1"
                                />
                                <BookSidebarItem
                                    img="/bg-students.jpg"
                                    title="Indian Economy"
                                    author="Ramesh Singh"
                                    tag="GS Paper 3"
                                />
                            </div>

                            <button
                                onClick={() => alert("Opening complete booklist catalog...")}
                                className="block w-full text-center mt-6 text-[#195ed8] text-sm font-bold hover:underline active:translate-y-0.5 transition-all"
                            >
                                View Full Booklist
                            </button>
                        </div>

                        {/* Topper's Talk Video Sidebar */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8">
                            <h3 className="text-lg font-bold text-[#0b1120] mb-6 flex items-center gap-2">
                                <Award className="text-emerald-500" size={20} />
                                Topper's Strategy
                            </h3>

                            <div className="group cursor-pointer">
                                <div className="aspect-video bg-blue-950 rounded-xl overflow-hidden relative mb-4">
                                    <img src="/bg-karmashila.jpg" alt="Video Thumbnail" className="w-full h-full object-cover object-top opacity-80 mix-blend-luminosity contrast-125 saturate-50 group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center">
                                        <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                            <Play size={20} className="text-[#195ed8] ml-1" />
                                        </div>
                                    </div>
                                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">18:45</span>
                                </div>
                                <h4 className="font-bold text-[#0b1120] leading-tight mb-1 group-hover:text-[#195ed8] transition-colors">How to clear Prelims in first attempt</h4>
                                <p className="text-slate-500 text-xs">AIR 44, UPSC 2022</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom: Strategy Webinars Grid */}
                <section className="mt-20">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-[#0b1120] mb-1">Upcoming & Past Webinars</h2>
                            <p className="text-slate-500 text-sm">Deep dives into specific topics and strategy sessions.</p>
                        </div>
                        <Link to="/webinars" className="text-[#195ed8] text-sm font-bold hover:underline flex items-center gap-1">
                            Browse All <ChevronRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <WebinarCard
                            status="Live Tomorrow"
                            statusColor="bg-emerald-100 text-emerald-700"
                            title="Mastering Ethics Case Studies"
                            expert="Dr. K. Sharma (Ex-IAS)"
                            img="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=2070&auto=format&fit=crop"
                        />
                        <WebinarCard
                            status="Recorded"
                            statusColor="bg-slate-100 text-slate-600"
                            title="Notes Making Strategy for Mains"
                            expert="Ankit Kumar (Faculty)"
                            img="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
                        />
                        <WebinarCard
                            status="Recorded"
                            statusColor="bg-slate-100 text-slate-600"
                            title="Decoding the History Syllabus"
                            expert="P. Singh (Subject Expert)"
                            img="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?q=80&w=2070&auto=format&fit=crop"
                        />
                    </div>
                </section>

            </div>
        </div>
    );
};

const PdfRow = ({ date, title, size, isNew }) => (
    <div className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 group">
        <div className="flex items-start gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isNew ? 'bg-blue-50 text-[#195ed8]' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-[#195ed8]'} transition-colors`}>
                <FileText size={20} />
            </div>
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">{date}</span>
                    {isNew && <span className="bg-[#195ed8] text-white text-[0.55rem] font-bold px-1.5 py-0.5 rounded tracking-widest uppercase">New</span>}
                </div>
                <h4 className="font-semibold text-[#0b1120] group-hover:text-[#195ed8] transition-colors">{title}</h4>
            </div>
        </div>
        <button
            onClick={() => alert(`Downloading "${title}" (${size})...`)}
            className="flex items-center gap-2 border border-slate-200 hover:border-[#195ed8] text-slate-600 hover:text-[#195ed8] font-bold text-sm px-4 py-2 rounded-lg transition-colors ml-14 md:ml-0 shrink-0 bg-white shadow-sm active:scale-95"
        >
            <Download size={16} /> <span className="hidden md:inline">PDF</span> <span className="text-xs text-slate-400 font-medium md:ml-1">({size})</span>
        </button>
    </div>
);

const BookSidebarItem = ({ img, title, author, tag }) => (
    <div className="flex gap-4 items-center group cursor-pointer">
        <div className="w-14 h-20 bg-blue-950 rounded flex-shrink-0 overflow-hidden border border-slate-200 shadow-sm">
            <img src={img} alt={title} className="w-full h-full object-cover opacity-80 mix-blend-luminosity contrast-125 saturate-50 group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div>
            <span className="text-[0.6rem] font-bold text-[#195ed8] uppercase tracking-wider block mb-1">{tag}</span>
            <h5 className="font-bold text-[#0b1120] text-sm leading-tight mb-0.5 group-hover:text-[#195ed8] transition-colors">{title}</h5>
            <p className="text-slate-500 text-xs">{author}</p>
        </div>
    </div>
);

const WebinarCard = ({ status, statusColor, title, expert, img }) => (
    <div className="group cursor-pointer flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-[16/9] bg-slate-900 relative overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 contrast-105 saturate-100" />
            <div className="absolute top-3 right-3">
                <span className={`${statusColor} text-[0.65rem] font-bold px-2 py-1 rounded backdrop-blur-sm uppercase tracking-wider border border-white/20 shadow-sm`}>
                    {status}
                </span>
            </div>
            <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                    <Play size={20} className="text-[#195ed8] ml-1" />
                </div>
            </div>
        </div>
        <div className="p-6">
            <h4 className="font-bold text-[#0b1120] text-lg leading-tight mb-2 group-hover:text-[#195ed8] transition-colors">{title}</h4>
            <p className="text-slate-500 text-sm font-medium">{expert}</p>
        </div>
    </div>
);

export default OpenResources;
