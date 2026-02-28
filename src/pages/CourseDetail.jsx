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
    Download
} from 'lucide-react';

const courseData = {
    'pg': {
        title: "Post-Graduate Program (1-Year)",
        duration: "12 Months Intensive",
        target: "Graduates / Final Year Students",
        intensity: "Full-Time (8 Hours/Day)",
        heroImg: "https://images.unsplash.com/photo-1523050335392-93851179ae2c?q=80&w=2070&auto=format&fit=crop",
        description: "An ultra-intensive course designed for dedicated aspirants who have completed their graduation and are ready for a rigorous, result-oriented preparation cycle.",
        stats: [
            { label: "Phase Coverage", value: "Prelims + Mains + Interview" },
            { label: "Daily Support", value: "24/7 Mentor Access" },
            { label: "Success Rate", value: "Elite Tier" }
        ],
        curriculum: [
            { phase: "Phase 1: Foundation (3 Months)", items: ["Detailed NCERT Coverage", "Basic CSAT Concepts", "Introduction to Answer Writing"] },
            { phase: "Phase 2: Core Mastery (6 Months)", items: ["Advanced GS Paper 1, 2, 3, 4", "Optional Subject Specialization", "Weekly Mains Mock Tests"] },
            { phase: "Phase 3: Final Thrust (3 Months)", items: ["Prelims Specific Test Series", "Current Affairs Yearly Roundup", "Personalized Interview DAF Analysis"] }
        ],
        features: [
            "Daily 3.5-hr Core Sessions",
            "Mains Daily Answer Writing (DAW)",
            "Exclusive Library Reference Access",
            "Weekly 1-on-1 Mentorship Performance Review"
        ]
    },
    'ug2': {
        title: "Undergraduate 2-Year Program",
        duration: "24 Months Balanced",
        target: "College Students (2nd/3rd Year)",
        intensity: "Moderate (Weekend + Evening)",
        heroImg: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
        description: "The ideal roadmap for college-goers who want to integrate UPSC preparation with their academic studies without burn-out.",
        stats: [
            { label: "Flexibility", value: "Weekend Batches" },
            { label: "Approach", value: "Integrated Prep" },
            { label: "Focus", value: "Concept Stability" }
        ],
        curriculum: [
            { phase: "Year 1: Concept Building", items: ["Static GS Foundation", "Standard Reference Books Mastery", "Newspaper Analysis Habits"] },
            { phase: "Year 2: Advanced Integration", items: ["Syllabus Completion", "CSAT Vertical Focus", "Mains Enrichment Program"] }
        ],
        features: [
            "Weekend Extended Sessions",
            "College Syllabus Compatibility",
            "Mapping & Location Specials",
            "Direct Faculty Interaction via Doubt App"
        ]
    },
    'ug3': {
        title: "Undergraduate 3-Year (Foundation)",
        duration: "36 Months Comprehensive",
        target: "First Year College Students",
        intensity: "Early Start (Low Pressure)",
        heroImg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
        description: "A three-year long-term foundational course designed to build an unshakable core, starting from the very basics and moving to advanced UPSC levels.",
        stats: [
            { label: "Start Point", value: "Zero Foundation" },
            { label: "Longevity", value: "3 Year Support" },
            { label: "Personality", value: "Holistic Growth" }
        ],
        curriculum: [
            { phase: "Year 1: Basic Foundations", items: ["NCERTs Simplified", "Critical Thinking & Ethics", "Basic Current Affairs Orientation"] },
            { phase: "Year 2: Syllabus Mastery", items: ["GS Core Subjects", "Optional Foundation", "Preliminary Test Basics"] },
            { phase: "Year 3: Examination Ready", items: ["Advanced GS Modules", "Intensive Mains Prep", "Mock Drills & All India Ranking"] }
        ],
        features: [
            "No-Pressure Evening Sessions",
            "Focus on Aptitude & Personality",
            "Soft Skills & Communication Modules",
            "Access to Premium Digital Resources"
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
        <div className="bg-white min-h-screen">
            {/* dynamic Hero */}
            <section className="relative h-[60vh] min-h-[500px] flex items-end">
                <div className="absolute inset-0 z-0">
                    <img src={course.heroImg} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/60 to-transparent"></div>
                </div>
                <div className="container relative z-10 mx-auto px-4 pb-16 max-w-6xl">
                    <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                        <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
                        <ChevronRight size={14} />
                        <span className="text-white">Details</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight max-w-3xl">
                        {course.title}
                    </h1>
                    <div className="flex flex-wrap gap-8 text-white/90">
                        <div className="flex items-center gap-2.5">
                            <Clock className="text-[#195ed8]" size={20} />
                            <span className="font-semibold">{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Target className="text-[#195ed8]" size={20} />
                            <span className="font-semibold">{course.target}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <ShieldCheck className="text-[#195ed8]" size={20} />
                            <span className="font-semibold">{course.intensity}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Overview & Key Stats */}
            <section className="py-20 bg-slate-50 border-b border-slate-100">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-2">
                            <h2 className="text-3xl font-extrabold text-[#0b1120] mb-8">Program Overview</h2>
                            <p className="text-lg text-slate-500 leading-relaxed mb-10">
                                {course.description}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {course.features.map((feature, i) => (
                                    <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm transition-transform hover:-translate-y-1">
                                        <div className="w-10 h-10 bg-blue-50 text-[#195ed8] rounded-full flex items-center justify-center shrink-0">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <p className="text-sm font-bold text-[#0b1120] leading-snug">{feature}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            {course.stats.map((stat, i) => (
                                <div key={i} className="bg-[#195ed8] p-8 rounded-[2rem] text-white shadow-xl shadow-blue-900/10">
                                    <span className="text-xs uppercase tracking-widest text-blue-200 block mb-2 font-bold">{stat.label}</span>
                                    <span className="text-2xl font-black block">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Curriculum Roadmap */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-[#0b1120] mb-4">Detailed Curriculum</h2>
                        <div className="w-12 h-1 bg-[#195ed8] mx-auto rounded-full mb-6"></div>
                        <p className="text-slate-500 max-w-2xl mx-auto">A data-driven roadmap to ensure every candidate masters every vertical of the UPSC syllabus.</p>
                    </div>

                    <div className="space-y-12">
                        {course.curriculum.map((phase, i) => (
                            <div key={i} className="relative pl-12 before:absolute before:left-[1rem] before:top-4 before:bottom-0 before:w-0.5 before:bg-slate-100 last:before:hidden">
                                <div className="absolute left-0 top-0 w-8 h-8 bg-white border-2 border-[#195ed8] rounded-full flex items-center justify-center z-10">
                                    <div className="w-2 h-2 bg-[#195ed8] rounded-full"></div>
                                </div>
                                <h3 className="text-2xl font-black text-[#0b1120] mb-6">{phase.phase}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {phase.items.map((item, j) => (
                                        <div key={j} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center gap-4 hover:bg-blue-50 transition-colors group">
                                            <div className="w-8 h-8 bg-white rounded flex items-center justify-center shadow-sm text-[#195ed8] group-hover:bg-[#195ed8] group-hover:text-white transition-colors font-bold text-xs ring-1 ring-slate-100">
                                                {j + 1}
                                            </div>
                                            <span className="text-sm font-semibold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Faculty Section - Premium Look */}
            <section className="py-24 bg-slate-900 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-[#195ed8] fill-current">
                        <path d="M0 0 L100 100 L100 0 Z" />
                    </svg>
                </div>
                <div className="container mx-auto px-4 max-w-6xl relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-black text-white mb-6 leading-tight">Expert Mentors <br /><span className="text-[#195ed8]">Assigned to You</span></h2>
                            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                                Our faculties are not just teachers; they are subject matter experts from Delhi and Hyderabad with deep experience in the Civil Services ecosystem.
                            </p>
                            <div className="space-y-6">
                                <div className="flex gap-5 items-center bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="w-14 h-14 bg-[#195ed8]/20 rounded-full flex items-center justify-center text-[#195ed8]">
                                        <Users size={28} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">Top 1% Educators</h4>
                                        <p className="text-slate-500 text-sm italic">Curated from the best pool across India</p>
                                    </div>
                                </div>
                                <div className="flex gap-5 items-center bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500">
                                        <MessageSquare size={28} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">Direct Doubt Resolution</h4>
                                        <p className="text-slate-500 text-sm italic">No barriers between student and expert</p>
                                    </div>
                                </div>
                                <button className="mt-4 flex items-center gap-2 text-white font-bold hover:text-[#195ed8] transition-colors">
                                    View Full Faculty Board <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <img src="https://images.unsplash.com/photo-1556157382-97dee2dcbfe5?q=80&w=2070&auto=format&fit=crop" alt="Faculty" className="w-full h-64 object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl" />
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" alt="Faculty" className="w-full h-48 object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <div className="space-y-4 pt-8">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" alt="Faculty" className="w-full h-48 object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500" />
                                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop" alt="Faculty" className="w-full h-64 object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Final CTA / Batch Info */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <div className="inline-block bg-blue-50 text-[#195ed8] font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-8 border border-blue-100">
                        Upcoming Batch: 15th March 2026
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0b1120] mb-6 tracking-tight">Ready to start?</h2>
                    <p className="text-slate-500 text-lg mb-12 leading-relaxed">
                        Join the next batch of future civil servants. Registration is now open for offline and online modes at our Hyderabad campus.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <Link to="/contact" className="bg-[#195ed8] text-white px-10 py-5 rounded-2xl font-black text-[15px] hover:bg-[#154cbd] transition-all shadow-2xl shadow-blue-900/30 active:scale-95 flex items-center justify-center gap-2">
                            Enroll Now & Pay Admin Fee <ArrowRight size={20} />
                        </Link>
                        <button className="bg-white border-2 border-slate-100 text-[#0b1120] px-10 py-5 rounded-2xl font-black text-[15px] hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-95 flex items-center justify-center gap-2">
                            <Download size={20} className="text-[#195ed8]" /> Download Syllabus
                        </button>
                    </div>
                    <p className="mt-8 text-slate-400 text-xs font-semibold uppercase tracking-widest">
                        Scholarship available for merit students & early birds
                    </p>
                </div>
            </section>
        </div>
    );
};

export default CourseDetail;
