import React, { useState } from 'react';
import { Download, ArrowRight, Book, Users, BookOpen, CheckCircle2 } from 'lucide-react';

const Booklist = () => {
    const [activeTab, setActiveTab] = useState('Geography');

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
            {/* Hero Header */}
            <div className="max-w-7xl mx-auto px-4 pt-8">
                <div className="relative rounded-[2rem] overflow-hidden bg-[#0b1120] pb-16 pt-24 px-6 md:px-12 flex flex-col items-center justify-center text-center shadow-lg h-[350px]">
                    {/* Background Image Setup */}
                    <div className="absolute inset-0 bg-slate-900">
                        <img
                            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop"
                            alt="Bookshelf Background"
                            className="w-full h-full object-cover object-center opacity-60 contrast-105 saturate-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-slate-900/60 to-transparent"></div>
                    </div>

                    <div className="relative z-10 max-w-3xl">
                        <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight drop-shadow-sm">
                            Ultimate UPSC Booklist
                        </h1>
                        <p className="text-lg text-slate-300 mb-10 leading-relaxed font-medium">
                            Curated by Experts to streamline your preparation journey. Everything you
                            need from foundation to final rank.
                        </p>
                        <button
                            onClick={() => alert("Preparing your personalized UPSC Booklist PDF for download...")}
                            className="bg-white hover:bg-slate-50 text-[#195ed8] font-bold py-3.5 px-8 rounded-lg shadow-md transition-colors flex items-center gap-2 mx-auto active:scale-95"
                        >
                            <Download size={18} /> Download PDF Version
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-16 space-y-20">

                {/* Core Subject Books */}
                <section>
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-3xl font-bold text-[#0b1120] tracking-tight">Core Subject Books</h2>
                        <button
                            onClick={() => alert("Loading full subject catalog...")}
                            className="text-[#195ed8] font-semibold cursor-pointer hover:underline text-sm flex items-center gap-1 group active:translate-x-1 transition-all"
                        >
                            View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <CoreBookCard
                            imgBg="bg-emerald-800"
                            imgPlaceholder={<div className="w-16 h-32 bg-white/20 rounded-md mask mask-squircle"></div>} // Abstract figure placeholder
                            title="Indian Polity"
                            author="M. Laxmikanth"
                            desc="The comprehensive guide for Prelims & Mains. Essential for every UPSC aspirant."
                        />
                        <CoreBookCard
                            imgBg="bg-slate-900"
                            imgPlaceholder={<div className="w-full h-full"><img src="https://images.unsplash.com/photo-1461360226052-8e36848590ae?q=80&w=2070&auto=format&fit=crop" alt="History" className="w-full h-full object-cover opacity-80 contrast-105 saturate-100" /></div>}
                            title="Modern History"
                            author="Bipan Chandra"
                            desc="Detailed narrative of India's struggle for independence and modern evolution."
                        />
                        <CoreBookCard
                            imgBg="bg-blue-950"
                            imgPlaceholder={<h3 className="text-blue-200 font-black text-2xl tracking-tighter text-center uppercase leading-none drop-shadow-md">Indian<br />Economy</h3>}
                            title="Indian Economy"
                            author="Ramesh Singh"
                            desc="Simplified complex economic concepts tailored specifically for civil services."
                        />
                        <CoreBookCard
                            imgBg="bg-slate-900"
                            imgPlaceholder={<div className="w-full h-full"><img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" alt="Geography" className="w-full h-full object-cover opacity-80 contrast-105 saturate-100" /></div>}
                            title="Geography of India"
                            author="Majid Husain"
                            desc="Extensive coverage of physical and human geography of the Indian subcontinent."
                        />
                    </div>
                </section>

                {/* NCERT Foundation */}
                <section className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
                            <div>
                                <h2 className="text-3xl font-bold text-[#0b1120] tracking-tight mb-2">NCERT Foundation</h2>
                                <p className="text-slate-500 text-lg">The building blocks for your UPSC preparation. Grades 6th to 12th.</p>
                            </div>
                            <div className="flex gap-2">
                                {['History', 'Geography', 'Civics', 'Science'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-5 py-2.5 font-bold text-sm rounded-lg transition-colors shadow-sm ${activeTab === tab ? 'bg-[#195ed8] text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            {activeTab === 'Geography' && (
                                <>
                                    <NcertCard title="Fundamentals of Phys. Geo" subt="Class 11th NCERT" />
                                    <NcertCard title="India: Physical Environment" subt="Class 11th NCERT" />
                                    <NcertCard title="Human Geography" subt="Class 12th NCERT" />
                                </>
                            )}
                            {activeTab !== 'Geography' && (
                                <div className="col-span-3 text-center py-12 text-slate-400 font-medium bg-slate-50/50 rounded-xl border border-slate-100 border-dashed">
                                    Select "Geography" to view mock items for this category.
                                </div>
                            )}
                        </div>

                        <div className="text-center">
                            <button
                                onClick={() => alert("Opening full NCERT library...")}
                                className="text-[#195ed8] font-bold hover:text-[#154cbd] transition-colors flex items-center gap-2 mx-auto active:scale-95"
                            >
                                Explore Complete NCERT Collection <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </section>

                {/* Reference Material for Optionals */}
                <section>
                    <div className="mb-10 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#0b1120] tracking-tight mb-3">Reference Material for Optionals</h2>
                        <p className="text-slate-500 text-lg">Standard textbooks and materials for popular optional subjects.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Sociology Card */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:shadow-md hover:border-blue-200 transition-all">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-[#0b1120] leading-tight mb-1">Sociology</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Optional</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#195ed8]">
                                    <Users size={24} />
                                </div>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> Haralambos & Holborn
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> George Ritzer - Sociological Theory
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> B.K. Nagla - Indian Sociological Thought
                                </li>
                            </ul>
                        </div>

                        {/* PSIR Card */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:shadow-md hover:border-blue-200 transition-all">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-[#0b1120] leading-tight mb-1">PSIR</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Optional</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#195ed8]">
                                    <BookOpen size={24} />
                                </div>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> O.P. Gauba - Political Theory
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> Andrew Heywood - Global Politics
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors line-clamp-2">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> Baylis & Smith - Globalization
                                </li>
                            </ul>
                        </div>

                        {/* Anthropology Card */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 hover:shadow-md hover:border-blue-200 transition-all">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-[#0b1120] leading-tight mb-1">Anthropology</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Optional</p>
                                </div>
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#195ed8]">
                                    <Book size={24} />
                                </div>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> Ember & Ember - Anthropology
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> Nadeem Hasnain - Indian Anthropology
                                </li>
                                <li className="flex items-start gap-3 text-[15px] text-slate-600 group cursor-pointer hover:text-[#195ed8] font-medium transition-colors">
                                    <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" /> P. Nath - Physical Anthropology
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

const CoreBookCard = ({ imgBg, imgPlaceholder, title, author, desc }) => (
    <div
        onClick={() => alert(`Opening details for ${title} by ${author}...`)}
        className="group cursor-pointer flex flex-col bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all active:scale-[0.98]"
    >
        <div className={`aspect-[3/4] rounded-xl overflow-hidden relative mb-5 flex items-center justify-center p-6 shadow-sm border border-black/5 ${imgBg}`}>
            {imgPlaceholder}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>
        <h3 className="font-bold text-[#0b1120] leading-tight mb-1 group-hover:text-[#195ed8] transition-colors text-lg">{title}</h3>
        <p className="text-[#195ed8] font-bold text-xs mb-3 uppercase tracking-wider">{author}</p>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
);

const NcertCard = ({ title, subt }) => (
    <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 shadow-sm flex items-center gap-5 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all cursor-pointer group">
        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0 border border-slate-100 group-hover:bg-[#195ed8] group-hover:text-white transition-colors">
            <Book size={24} className="text-[#195ed8] group-hover:text-white transition-colors" />
        </div>
        <div className="min-w-0">
            <h3 className="font-bold text-[#0b1120] text-[15px] truncate pr-2 group-hover:text-[#195ed8] transition-colors">{title}</h3>
            <p className="text-slate-500 font-medium text-xs mt-1 uppercase tracking-wider">{subt}</p>
        </div>
    </div>
);

export default Booklist;
