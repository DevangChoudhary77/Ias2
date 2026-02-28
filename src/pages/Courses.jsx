import React from 'react';
import { ArrowRight, BookOpen, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Courses = () => {
    return (
        <div className="bg-slate-50 min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-4 max-w-[1200px]">

                {/* Header with Image */}
                <div className="mb-16 relative rounded-3xl overflow-hidden bg-slate-900 p-10 md:p-16 border border-slate-200 shadow-sm">
                    <img src="/WhatsApp Image 2026-02-28 at 1.16.30 AM.jpeg" alt="National Emblem" className="absolute inset-0 w-full h-full object-cover object-center opacity-70 contrast-105 saturate-100 scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0b1120]/80 via-[#0b1120]/30 to-transparent"></div>
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-4xl md:text-[3.25rem] font-extrabold text-white mb-4 tracking-tight drop-shadow-md">Our UPSC Programs</h1>
                        <p className="text-lg md:text-xl text-blue-100 max-w-2xl leading-relaxed font-medium drop-shadow-sm">
                            Structured preparation designed for every stage of your academic journey. From foundational NCERTs to advanced answer writing.
                        </p>
                    </div>
                </div>

                {/* Comparison Table Section */}
                <div className="mb-24">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-6 h-6 bg-[#195ed8] rounded flex items-center justify-center text-white">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14h6v6H4z" /><path d="M14 4h6v6h-6z" /><path d="M4 4h6v6H4z" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-[#0b1120]">Program Comparison</h2>
                    </div>

                    <div className="bg-white border text-[13px] border-slate-200 rounded-2xl overflow-hidden shadow-sm overflow-x-auto">
                        <table className="w-full min-w-[800px] text-left">
                            <thead className="bg-white border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-6 font-semibold text-slate-500 w-1/4 uppercase tracking-wider text-[0.65rem]">Feature</th>
                                    <th className="px-6 py-6 font-bold text-[#195ed8] w-1/4">Post-Graduate (1-Year)</th>
                                    <th className="px-6 py-6 font-semibold text-[#0b1120] w-1/4">Undergrad (2-Year)</th>
                                    <th className="px-6 py-6 font-semibold text-[#0b1120] w-1/4">Undergrad (3-Year)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-600">
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Duration</td>
                                    <td className="px-6 py-5">12 Months (Intensive)</td>
                                    <td className="px-6 py-5">24 Months Balanced</td>
                                    <td className="px-6 py-5">36 Months Foundation</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Target Audience</td>
                                    <td className="px-6 py-5">Graduates / Final Year</td>
                                    <td className="px-6 py-5">Second Year College</td>
                                    <td className="px-6 py-5">First Year College</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Course Depth</td>
                                    <td className="px-6 py-5">Advanced GS + CSAT</td>
                                    <td className="px-6 py-5">Basics + Advanced GS</td>
                                    <td className="px-6 py-5">NCERT + GS Foundation</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Test Series</td>
                                    <td className="px-6 py-5">Full Prelims & Mains</td>
                                    <td className="px-6 py-5">Phase-wise Progression</td>
                                    <td className="px-6 py-5">Weekly & Monthly Tests</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Mentorship</td>
                                    <td className="px-6 py-5">Performance Tracking</td>
                                    <td className="px-6 py-5">Personalized Guidance</td>
                                    <td className="px-6 py-5">1-on-1 Dedicated Mentor</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-5 font-medium text-[#0b1120]">Focus Area</td>
                                    <td className="px-6 py-5">Result Oriented</td>
                                    <td className="px-6 py-5">Concept Mastery</td>
                                    <td className="px-6 py-5">Personality Development</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Program Cards */}
                <div className="flex flex-col lg:flex-row gap-8 mb-24 justify-center">
                    {/* Intensive Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group overflow-hidden">
                        <div className="h-48 overflow-hidden relative bg-slate-900">
                            <img src="/bg-students.jpg" alt="Students Studying" className="w-full h-full object-cover object-center opacity-80 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute top-4 left-4 z-10">
                                <span className="bg-emerald-500 text-white text-[0.6rem] font-bold px-2.5 py-1 rounded shadow-sm uppercase tracking-widest">Intensive</span>
                            </div>
                        </div>
                        <div className="p-8 flex flex-col flex-grow">
                            <h3 className="text-2xl font-bold text-[#0b1120] mb-2 leading-tight mt-2">Post-Graduate Program</h3>
                            <p className="text-slate-500 text-sm mb-8 leading-relaxed">Designed for aspirants ready for full-time preparation.</p>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {['Daily 4-hour rigorous sessions', 'Mains Answer Writing (Daily)', 'Current Affairs Analysis'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600 text-[14px]">
                                        <CheckCircle2 size={16} className="text-[#195ed8] shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/courses/pg"
                                className="w-full py-3.5 border border-[#195ed8] text-[#195ed8] font-bold text-sm rounded-lg hover:bg-blue-50 transition-colors active:scale-95 text-center flex items-center justify-center"
                            >
                                Program Details
                            </Link>
                        </div>
                    </div>

                    {/* Most Popular Card */}
                    <div className="bg-[#195ed8] text-white rounded-2xl shadow-lg flex-1 flex flex-col relative z-10 transform lg:-translate-y-4 overflow-hidden group">
                        <div className="p-8 flex flex-col flex-grow relative z-10">
                            <span className="bg-white/20 text-white text-[0.6rem] font-bold px-2 py-1 rounded backdrop-blur-sm w-max uppercase tracking-wider mb-6 shadow-sm">Most Popular</span>
                            <h3 className="text-2xl font-bold mb-2 leading-tight">Undergraduate 2-Year</h3>
                            <p className="text-blue-200 text-sm mb-8 leading-relaxed">The ideal balance between college and IAS prep.</p>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {['Weekend + Evening Batches', 'Comprehensive Syllabus Coverage', 'Interview Guidance Program'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-blue-50 text-[14px] font-medium">
                                        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5"><div className="w-2 h-2 rounded-full bg-white"></div></div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/courses/ug2"
                                className="w-full py-3.5 bg-white text-[#195ed8] font-bold text-sm rounded-lg hover:bg-slate-50 transition-colors shadow-lg active:scale-95 text-center flex items-center justify-center"
                            >
                                Program Details
                            </Link>
                        </div>
                    </div>

                    {/* Early Start Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group overflow-hidden">
                        <div className="h-48 overflow-hidden relative bg-slate-900 pb-0">
                            <img src="/bg-police.jpg" alt="Mentorship" className="w-full h-full object-cover object-center opacity-80 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute top-4 left-4 z-10">
                                <span className="bg-slate-800/80 text-white text-[0.6rem] font-bold px-2.5 py-1 rounded shadow-sm backdrop-blur-sm uppercase tracking-widest">Early Start</span>
                            </div>
                        </div>
                        <div className="p-8 flex flex-col flex-grow">
                            <h3 className="text-2xl font-bold text-[#0b1120] mb-2 leading-tight mt-2">Undergraduate 3-Year</h3>
                            <p className="text-slate-500 text-sm mb-8 leading-relaxed">Build a rock-solid foundation from day one.</p>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {['NCERT Foundation Classes', 'Weekly Magazine Summaries', 'Soft Skills & Ethics Modules'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-600 text-[14px]">
                                        <CheckCircle2 size={16} className="text-[#195ed8] shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/courses/ug3"
                                className="w-full py-3.5 border border-[#195ed8] text-[#195ed8] font-bold text-sm rounded-lg hover:bg-blue-50 transition-colors active:scale-95 text-center flex items-center justify-center"
                            >
                                Program Details
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Splits */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

                    {/* Optional Subjects List */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="text-[#195ed8]" size={24} />
                            <h2 className="text-2xl font-bold text-[#0b1120]">Optional Subjects</h2>
                        </div>
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
                            <OptionalRow title="Public Administration" desc="Guided by retired IAS officers with 20+ years of experience." />
                            <OptionalRow title="Sociology" desc="Simplified conceptual learning with real-world case studies." />
                            <OptionalRow title="Geography" desc="Mapping-intensive sessions with focus on contemporary issues." />
                            <OptionalRow title="History" desc="Chronological understanding with high-yield focus areas." />
                        </div>
                    </div>

                    {/* Mentorship Banner */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Users className="text-[#195ed8]" size={24} />
                            <h2 className="text-2xl font-bold text-[#0b1120]">1-on-1 Mentorship</h2>
                        </div>
                        <div className="bg-[#0b1120] rounded-2xl shadow-lg overflow-hidden relative group cursor-pointer mb-6 aspect-video max-h-[260px]">
                            <img src="/bg-lbsnaa.jpg" alt="Mentorship" className="w-full h-full object-cover opacity-60 mix-blend-luminosity contrast-125 saturate-50 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700" />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 pb-8 px-6 pt-16">
                                <h3 className="text-white font-bold mb-1 text-lg">Real-time Feedback Loop</h3>
                                <p className="text-slate-300 text-sm w-5/6 leading-relaxed">Every student is assigned a personal mentor who has cleared the interview stage.</p>
                            </div>
                        </div>

                        {/* Mentorship features grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 rounded-xl p-5">
                                <span className="block text-[#195ed8] font-black text-xl mb-0.5">24/7</span>
                                <span className="text-blue-900 text-xs font-bold uppercase tracking-wider">Doubt Support</span>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-5">
                                <span className="block text-[#195ed8] font-black text-xl mb-0.5">Weekly</span>
                                <span className="text-blue-900 text-xs font-bold uppercase tracking-wider">Progress Review</span>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-5">
                                <span className="block text-[#195ed8] font-black text-xl mb-0.5">Custom</span>
                                <span className="text-blue-900 text-xs font-bold uppercase tracking-wider">Study Plans</span>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-5">
                                <span className="block text-[#195ed8] font-black text-xl mb-0.5">Direct</span>
                                <span className="text-blue-900 text-xs font-bold uppercase tracking-wider">Faculty Access</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Final CTA */}
                <div className="bg-[#195ed8] rounded-3xl p-10 lg:p-14 text-center shadow-xl shadow-blue-900/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#154cbd] to-transparent opacity-50 pointer-events-none"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Unsure which program fits you?</h2>
                        <p className="text-blue-100 mb-8 max-w-xl mx-auto text-[15px] leading-relaxed">
                            Take our 5-minute assessment test or book a free counseling session with our expert mentors today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/contact"
                                className="bg-white text-[#195ed8] font-bold px-8 py-3.5 rounded-lg hover:bg-slate-50 transition-colors pointer-events-auto shadow-lg shadow-black/5 text-sm active:scale-95 text-center flex items-center justify-center"
                            >
                                Book Free Counseling
                            </Link>
                            <button
                                onClick={() => alert("Assessment test starting now. Please ensure a stable internet connection.")}
                                className="border border-white/60 text-white font-bold px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors pointer-events-auto text-sm active:scale-95"
                            >
                                Take Assessment
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

const OptionalRow = ({ title, desc }) => (
    <div
        onClick={() => alert(`Showing syllabus for ${title}...`)}
        className="px-6 py-5 hover:bg-slate-50 transition-colors flex justify-between items-center group cursor-pointer active:bg-blue-50/50"
    >
        <div>
            <h4 className="font-bold text-[#0b1120] mb-1 group-hover:text-[#195ed8] transition-colors">{title}</h4>
            <p className="text-slate-500 text-xs font-medium">{desc}</p>
        </div>
        <ArrowRight size={18} className="text-slate-300 group-hover:text-[#195ed8] group-hover:translate-x-1 transition-all" />
    </div>
);

export default Courses;
