import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    CheckCircle2,
    Clock,
    Calendar,
    BookOpen,
    Users,
    ArrowRight,
    Award,
    Target,
    ShieldCheck,
    MessageSquare,
    ChevronRight,
    Download,
    Layers,
    Newspaper,
    PenTool,
    Map,
    Zap,
    History,
    FileText,
    Monitor
} from 'lucide-react';

const courseData = {
    'pg': {
        title: "Post-Graduate Program (1-Year)",
        duration: "12 Months Intensive",
        classDuration: "3.5 Hours",
        target: "Graduates / Attempt 2027",
        intensity: "Full-Time Rigorous",
        heroImg: "/course_hall.png",
        description: "An ultra-intensive course designed for dedicated aspirants who have completed their graduation and are ready for a rigorous, result-oriented preparation cycle for the 2027 attempt.",
        stats: [
            { label: "Phase Coverage", value: "Prelims + Mains + Interview" },
            { label: "Daily Support", value: "24/7 Mentor Access" },
            { label: "Focus", value: "Complete GS + CSAT" }
        ],
        features: [
            { icon: <Layers size={20} />, text: "Preparation of All GS Papers, Essay & CSAT" },
            { icon: <Zap size={20} />, text: "Includes Basics & Foundation" },
            { icon: <Newspaper size={20} />, text: "Daily Current Affairs Classes" },
            { icon: <BookOpen size={20} />, text: "Regularly Updated Study Material" },
            { icon: <History size={20} />, text: "In-depth PYQ's Analysis" },
            { icon: <Calendar size={20} />, text: "Daily, Weekly & Monthly Tests" },
            { icon: <PenTool size={20} />, text: "Answer Writing Practice Sessions" },
            { icon: <Monitor size={20} />, text: "Offline classes with online access" },
            { icon: <Users size={20} />, text: "Dedicated Mentorship Support" },
            { icon: <Award size={20} />, text: "Professional Interview Guidance" },
            { icon: <ShieldCheck size={20} />, text: "Support after course completion" }
        ]
    },
    'ug2': {
        title: "Undergraduate 2-Year Program",
        duration: "24 Months Balanced",
        classDuration: "3 / 3.5 Hours",
        target: "Undergraduates / Attempt 2028",
        intensity: "Dual-Path Integrated",
        heroImg: "/course_study.png",
        description: "The ideal roadmap for college-goers who want to integrate UPSC preparation with their academic studies. Focuses on strong fundamentals and stepwise mastery for the 2028 attempt.",
        stats: [
            { label: "Flexibility", value: "College Compatible" },
            { label: "Approach", value: "Stepwise Learning" },
            { label: "Focus", value: "NCERT + Standard" }
        ],
        features: [
            { icon: <Layers size={20} />, text: "GS Foundation with New & Old NCERTs" },
            { icon: <Map size={20} />, text: "Special focus on Mapping Classes" },
            { icon: <ArrowRight size={20} />, text: "Step-wise learning to cover CSAT" },
            { icon: <PenTool size={20} />, text: "Learn 'How to make notes' & Newspaper reading" },
            { icon: <Layers size={20} />, text: "Preparation of All GS Papers, Essay & CSAT" },
            { icon: <Zap size={20} />, text: "Includes Advanced Basics" },
            { icon: <Newspaper size={20} />, text: "Current Affairs Classes" },
            { icon: <BookOpen size={20} />, text: "Updated Material" },
            { icon: <History size={20} />, text: "PYQ's" },
            { icon: <Calendar size={20} />, text: "Daily, Weekly & Monthly Test" },
            { icon: <PenTool size={20} />, text: "Answer writing Practice" },
            { icon: <Monitor size={20} />, text: "Offline classes with online access" },
            { icon: <Users size={20} />, text: "Mentorship Support" },
            { icon: <Award size={20} />, text: "Interview Guidance" },
            { icon: <ShieldCheck size={20} />, text: "Support after course completion" }
        ]
    },
    'ug3': {
        title: "Undergraduate 3-Year (Foundation)",
        duration: "36 Months Comprehensive",
        classDuration: "3 / 3.5 Hours",
        target: "Undergraduates / Attempt 2029-30",
        intensity: "Foundational & Holistic",
        heroImg: "/course_mentor.png",
        description: "A comprehensive three-year long-term course starting from absolute zero. Designed to build an unshakable core for the 2029/2030 attempts.",
        stats: [
            { label: "Start Point", value: "Zero Foundation" },
            { label: "Longevity", value: "3 Year Support" },
            { label: "Bonus", value: "Crash Course Incl." }
        ],
        features: [
            { icon: <Layers size={20} />, text: "GS Foundation with New & Old NCERTs" },
            { icon: <Map size={20} />, text: "Special focus on Mapping Classes" },
            { icon: <ArrowRight size={20} />, text: "Step-wise learning to cover CSAT" },
            { icon: <PenTool size={20} />, text: "Learn 'How to make notes' & Newspaper reading" },
            { icon: <Layers size={20} />, text: "Preparation of All GS Papers, Essay & CSAT" },
            { icon: <Zap size={20} />, text: "In-depth Basics" },
            { icon: <Newspaper size={20} />, text: "Current Affairs Classes" },
            { icon: <BookOpen size={20} />, text: "Updated Material" },
            { icon: <History size={20} />, text: "PYQ's" },
            { icon: <Calendar size={20} />, text: "Daily, Weekly & Monthly Test" },
            { icon: <PenTool size={20} />, text: "Answer writing Practice" },
            { icon: <Monitor size={20} />, text: "Offline classes with online access" },
            { icon: <Users size={20} />, text: "Mentorship Support" },
            { icon: <Award size={20} />, text: "Interview Guidance" },
            { icon: <ShieldCheck size={20} />, text: "Support after course completion" },
            { icon: <Zap size={20} />, text: "Prelims Crash Course Included" },
            { icon: <FileText size={20} />, text: "Mains Revision Class Included" }
        ]
    }
};

const CourseDetail = () => {
    const { id } = useParams();
    const course = courseData[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-[#0b1120] mb-4">Course Not Found</h2>
                    <Link to="/courses" className="text-[#195ed8] font-bold hover:underline">Return to Courses</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen selection:bg-[#195ed8]/10 selection:text-[#195ed8]">
            {/* dynamic Hero */}
            <section className="relative h-[70vh] min-h-[600px] flex items-end overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={course.heroImg} alt={course.title} className="w-full h-full object-cover animate-ken-burns" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/70 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#195ed8] to-transparent opacity-30"></div>
                </div>
                <div className="container relative z-10 mx-auto px-4 pb-20 max-w-6xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-300 font-bold text-[10px] uppercase tracking-[0.2em] mb-8 animate-fade-in">
                        <Link to="/courses" className="hover:text-white transition-colors">Strategic Program</Link>
                        <ChevronRight size={12} className="opacity-50" />
                        <span className="text-white">{course.title.split(' ')[0]}</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight max-w-4xl drop-shadow-2xl animate-fade-in-up">
                        {course.title}
                    </h1>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 animate-fade-in-up transition-all delay-200">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-white/50 text-[10px] uppercase tracking-widest font-black">Period</span>
                            <div className="flex items-center gap-2.5 text-white">
                                <Clock className="text-[#195ed8]" size={18} />
                                <span className="font-bold text-lg">{course.duration}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-white/50 text-[10px] uppercase tracking-widest font-black">Class Time</span>
                            <div className="flex items-center gap-2.5 text-white">
                                <Zap className="text-[#195ed8]" size={18} />
                                <span className="font-bold text-lg">{course.classDuration}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-white/50 text-[10px] uppercase tracking-widest font-black">Target</span>
                            <div className="flex items-center gap-2.5 text-white">
                                <Target className="text-[#195ed8]" size={18} />
                                <span className="font-bold text-lg">{course.target.split(' / ')[1]}</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-white/50 text-[10px] uppercase tracking-widest font-black">Mode</span>
                            <div className="flex items-center gap-2.5 text-white">
                                <Monitor className="text-[#195ed8]" size={18} />
                                <span className="font-bold text-lg">Hybrid Available</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Overview & Key Stats */}
            <section className="py-24 bg-slate-50 relative">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                        <div className="lg:col-span-8">
                            <div className="inline-block bg-[#195ed8]/10 text-[#195ed8] font-black text-xs uppercase tracking-widest px-4 py-1 rounded-sm mb-6">
                                The Roadmap
                            </div>
                            <h2 className="text-4xl font-black text-[#0b1120] mb-8 leading-tight tracking-tight">Everything You Need to <br /><span className="text-[#195ed8]">Secure Your Selection.</span></h2>
                            <p className="text-xl text-slate-500 leading-relaxed mb-12 font-medium">
                                {course.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {course.features.map((feature, i) => (
                                    <div key={i} className="flex gap-4 p-6 bg-white rounded-3xl border border-slate-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:border-[#195ed8]/30 hover:shadow-xl hover:shadow-[#195ed8]/5 transition-all group overflow-hidden relative">
                                        <div className="absolute top-0 right-0 p-1 opacity-0 group-hover:opacity-10 transition-opacity">
                                            <ShieldCheck size={40} className="text-[#195ed8]" />
                                        </div>
                                        <div className="w-12 h-12 bg-blue-50 text-[#195ed8] rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                                            {feature.icon}
                                        </div>
                                        <div className="pt-0.5">
                                            <p className="text-[15px] font-bold text-[#0b1120] leading-snug group-hover:text-[#195ed8] transition-colors">{feature.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
                            <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#195ed8] rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                <h4 className="text-xl font-black mb-8 relative z-10 flex items-center gap-3">
                                    <Award className="text-[#195ed8]" /> Program Vitals
                                </h4>
                                <div className="space-y-8 relative z-10">
                                    {course.stats.map((stat, i) => (
                                        <div key={i} className="border-b border-white/5 pb-6 last:border-0 last:pb-0">
                                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#195ed8] block mb-2 font-black italic">{stat.label}</span>
                                            <span className="text-xl font-black block tracking-tight">{stat.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <Link to="/contact" className="mt-10 w-full inline-flex items-center justify-center gap-2 bg-[#195ed8] text-white py-4 rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform active:scale-95">
                                    Enquire Now <ArrowRight size={18} />
                                </Link>
                            </div>

                            <div className="p-8 rounded-[2rem] border-2 border-slate-100 bg-white shadow-sm flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                                    <MessageSquare size={32} />
                                </div>
                                <h5 className="font-black text-slate-900 mb-2">Speak to Mentor</h5>
                                <p className="text-xs text-slate-500 mb-6 font-medium">Need help deciding? Our official counselors are here to help you guide.</p>
                                <a href="https://wa.me/911412345678" className="font-black text-[#195ed8] hover:underline flex items-center gap-2">
                                    Chat on WhatsApp <ArrowRight size={14} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Immersive Visual Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-col lg:flex-row gap-12 items-center mb-20 animate-fade-in">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                                A <span className="text-[#195ed8]">Cinematic</span> Learning <br />Environment
                            </h2>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                Success in UPSC requires more than just books. It requires an ecosystem of discipline, focus, and state-of-the-art infrastructure. From our elite library to high-tech lecture halls, we provide it all.
                            </p>
                        </div>
                        <div className="lg:w-1/2 flex justify-end">
                            <div className="w-24 h-1 bg-[#195ed8] rounded-full hidden lg:block"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 group relative h-[500px] overflow-hidden rounded-[3rem] shadow-2xl">
                            <img src="/course_hall.png" alt="Lecture Hall" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                            <div className="absolute bottom-10 left-10 text-white">
                                <h3 className="text-3xl font-black mb-2 tracking-tight">Digital Lecture Theatres</h3>
                                <p className="text-white/70 font-bold uppercase tracking-widest text-[10px]">High-Tech Learning</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6">
                            <div className="h-full group relative overflow-hidden rounded-[2.5rem] shadow-xl">
                                <img src="/course_study.png" alt="Library" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-40"></div>
                                <div className="absolute bottom-6 left-6 text-white">
                                    <h4 className="text-lg font-black">Elite Library</h4>
                                </div>
                            </div>
                            <div className="h-full group relative overflow-hidden rounded-[2.5rem] shadow-xl">
                                <img src="/course_mentor.png" alt="Mentorship" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-40"></div>
                                <div className="absolute bottom-6 left-6 text-white">
                                    <h4 className="text-lg font-black">1-on-1 Mentorship</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Curriculum Roadmap - The 'Lively' part */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute -left-20 top-0 w-96 h-96 bg-[#195ed8]/5 rounded-full blur-[100px]"></div>
                <div className="absolute -right-20 bottom-0 w-96 h-96 bg-[#195ed8]/5 rounded-full blur-[100px]"></div>

                <div className="container mx-auto px-4 max-w-6xl relative z-10">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest mb-6">
                            <Layers size={14} className="text-[#195ed8]" /> The Curriculum
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#0b1120] mb-4 tracking-tight">Strategic Roadmap to LBSNAA</h2>
                        <div className="w-16 h-1.5 bg-[#195ed8] mx-auto rounded-full mb-8"></div>
                        <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg italic">"Success is a journey of small, consistent steps, mastered over time."</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {course.id === 'pg' ? (
                            <>
                                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:translate-y-[-8px] transition-all group active:scale-95">
                                    <div className="w-14 h-14 bg-blue-50 text-[#195ed8] rounded-2xl flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-[#195ed8] group-hover:text-white transition-all shadow-blue-900/10">
                                        <History size={24} />
                                    </div>
                                    <h3 className="text-2xl font-black text-[#0b1120] mb-4">Phase 1: Foundation</h3>
                                    <p className="text-slate-500 mb-8 font-medium">Months 1-3: Deep dive into NCERTs and building a rigid static core.</p>
                                    <div className="space-y-3">
                                        {["6-12th NCERT Coverage", "Basic CSAT Concepts", "Daily Hindu Analysis"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-8 rounded-[2.5rem] bg-slate-900 border border-slate-800 text-white shadow-xl translate-y-[-16px] group active:scale-95">
                                    <div className="w-14 h-14 bg-[#195ed8] text-white rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-900/40 transform -rotate-3 group-hover:rotate-0 transition-transform">
                                        <Zap size={24} />
                                    </div>
                                    <h3 className="text-2xl font-black mb-4">Phase 2: Core Vertical</h3>
                                    <p className="text-slate-300/80 mb-8 font-medium">Months 4-9: Master standard reference books and Optional subjects.</p>
                                    <div className="space-y-3">
                                        {["GS Paper 1, 2, 3 & 4 Mastery", "Optional Subject 1st Cycle", "Mains Answer writing practice"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-100">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:translate-y-[-8px] transition-all group active:scale-95">
                                    <div className="w-14 h-14 bg-blue-50 text-[#195ed8] rounded-2xl flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-[#195ed8] group-hover:text-white transition-all">
                                        <Award size={24} />
                                    </div>
                                    <h3 className="text-2xl font-black text-[#0b1120] mb-4">Phase 3: Final Launch</h3>
                                    <p className="text-slate-500 mb-8 font-medium">Months 10-12: Prelims intensive testing and DAF interview drills.</p>
                                    <div className="space-y-3">
                                        {["Intensive Test Series", "Current Affairs 1yr Roundup", "Mock Personality Tests"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:translate-y-[-8px] transition-all">
                                    <h3 className="text-2xl font-black text-[#0b1120] mb-4">Year 1</h3>
                                    <p className="text-slate-500 mb-6 font-medium font-bold text-[#195ed8] leading-tight mb-8">Concept stability and Newspaper Habit</p>
                                    <img src="/annie-spratt-WCgioEcEVNc-unsplash.jpg" className="w-full h-40 object-cover rounded-2xl mb-6 shadow-sm" />
                                    <div className="space-y-3">
                                        {["Basics fundamentals", "Mapping Special Focus", "Note-making Mastery"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:translate-y-[-8px] transition-all">
                                    <h3 className="text-2xl font-black text-[#0b1120] mb-4">Year 2</h3>
                                    <p className="text-slate-500 mb-6 font-medium text-[#195ed8] font-bold leading-tight mb-8">Syllabus Completion & CSAT</p>
                                    <img src="/naveed-ahmed-9Dt4WutvwDs-unsplash.jpg" className="w-full h-40 object-cover rounded-2xl mb-6 shadow-sm" />
                                    <div className="space-y-3">
                                        {["All GS Papers mastery", "Stepwise CSAT coverage", "Weekly Mock Drills"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm hover:translate-y-[-8px] transition-all">
                                    <h3 className="text-2xl font-black text-[#0b1120] mb-4">Final Year</h3>
                                    <p className="text-slate-500 mb-6 font-medium text-[#195ed8] font-bold leading-tight mb-8">Examination Mode & Revision</p>
                                    <img src="/zoshua-colah-63XE3w5nK7A-unsplash.jpg" className="w-full h-40 object-cover rounded-2xl mb-6 shadow-sm" />
                                    <div className="space-y-3">
                                        {["Prelims Crash Course", "Mains Revision Classes", "High-Stakes Hall Simulation"].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195ed8]"></div> {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Support Section - Interactive look */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="absolute -top-10 -left-10 w-20 h-20 bg-[#195ed8] rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>
                            <img src="/group-four-south-asian-men-s-posed-business-meeting-cafe-indians-together-sign-important-documents-contract-study-work.jpg" alt="Student Support" className="rounded-[3rem] shadow-2xl relative z-10 w-full h-[500px] object-cover" />
                            <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 z-20 max-w-[240px] hidden md:block">
                                <span className="text-4xl font-black text-[#195ed8] block mb-2 tracking-tighter">100%</span>
                                <p className="text-xs font-black text-slate-900 uppercase tracking-widest leading-snug">Support After Course Completion</p>
                            </div>
                        </div>
                        <div>
                            <div className="inline-flex items-center gap-2 text-[#195ed8] font-black text-xs uppercase tracking-[0.3em] mb-6">
                                <History size={16} /> Beyond Classes
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight tracking-tight">Support That Never <br /><span className="text-[#195ed8]">Ends With The Course.</span></h2>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
                                We believe mentorship doesn't end when the classroom hours are over. Our aspirants get lifelong access to our library, current affairs updates, and mentor guidance until they walk into those final interview doors.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {["Direct Faculty Interaction", "Lifetime Resource Access", "Post-Course Mock Tests", "Interview Board Mock Drill"].map((point, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[#195ed8]"></div>
                                        <span className="font-bold text-slate-800 text-sm whitespace-nowrap">{point}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="mt-12 flex items-center gap-3 bg-slate-50 text-slate-900 px-8 py-4 rounded-xl font-black text-sm border-2 border-slate-100 hover:bg-white hover:border-[#195ed8]/30 transition-all active:scale-95 group">
                                Learn about our Legacy <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Final CTA */}
            <section className="py-32 bg-slate-900 relative mt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/bg-lbsnaa.jpg" alt="Final CTA" className="w-full h-full object-cover opacity-20 filter grayscale hover:grayscale-0 transition-all duration-[3000ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-900"></div>
                </div>

                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <div className="w-20 h-px bg-[#195ed8] mx-auto mb-10 opacity-50"></div>
                    <div className="inline-block bg-[#195ed8]/20 text-[#195ed8] font-black text-[10px] uppercase tracking-[0.3em] px-6 py-2 rounded-full mb-10 border border-[#195ed8]/30 backdrop-blur-md">
                        Upcoming Batch: 15th March 2026
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-none animate-pulse">Your Journey to the <br /> <span className="text-[#195ed8]">Secretariat Starts Here.</span></h2>
                    <p className="text-slate-400 text-xl mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
                        Join the next batch of future civil servants. Registration is now open for offline and online modes at our Hyderabad campus.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link to="/contact" className="w-full sm:w-auto bg-[#195ed8] text-white px-12 py-6 rounded-2xl font-black text-lg hover:bg-white hover:text-[#195ed8] transition-all shadow-[0_20px_50px_-10px_rgba(25,94,216,0.4)] active:scale-95 flex items-center justify-center gap-3">
                            Claim Your Seat Now <ArrowRight size={24} />
                        </Link>
                        <button className="w-full sm:w-auto bg-black/40 backdrop-blur-md border border-white/10 text-white px-12 py-6 rounded-2xl font-black text-lg hover:bg-white/5 transition-all active:scale-95 flex items-center justify-center gap-3">
                            <Download size={24} className="text-[#195ed8]" /> Prospectus PDF
                        </button>
                    </div>
                    <div className="mt-12 flex items-center justify-center gap-8 opacity-40">
                        <span className="text-white text-[10px] uppercase tracking-widest font-black">Limited Seats Only</span>
                        <div className="w-2 h-2 rounded-full bg-white/20"></div>
                        <span className="text-white text-[10px] uppercase tracking-widest font-black">Early Bird Scholarship</span>
                    </div>
                </div>
            </section>

            {/* Global Smooth Scroller Styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes ken-burns {
                    0% { transform: scale(1); }
                    100% { transform: scale(1.1); }
                }
                .animate-ken-burns {
                    animation: ken-burns 20s linear infinite alternate;
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 1.5s ease forwards;
                }
            `}} />
        </div>
    );
};

export default CourseDetail;
