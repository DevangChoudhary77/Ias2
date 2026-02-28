import React from 'react';
import { BookOpen, Users, Compass, Shield, Award, CheckCircle2, Mail, MapPin, Send, HelpCircle, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0 bg-white overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=2076&auto=format&fit=crop"
                        alt="Academy Campus"
                        className="w-full h-full object-cover object-center opacity-100 contrast-100 saturate-100 scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-4 md:px-8 max-w-5xl mt-16">
                    <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                        Empowering Leaders <br />
                        <span className="text-[#3b82f6]">of Tomorrow</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
                        India's Premier Institute for Focused IAS Preparation. Join our community of dedicated civil service aspirants in Hyderabad.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <Link to="/courses" className="bg-[#195ed8] text-white px-8 py-4 rounded-md font-bold text-[15px] hover:bg-[#154cbd] transition-colors shadow-lg shadow-blue-900/20 text-center">
                            Explore Programs
                        </Link>
                        <Link to="/contact" className="bg-white/5 hover:bg-white/10 text-white border border-white/20 backdrop-blur-sm px-8 py-4 rounded-md font-bold text-[15px] transition-colors text-center active:scale-95">
                            Call Admissions
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="py-24 text-center px-4 relative z-20 overflow-hidden bg-[#0b1120]">
                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="text-[#195ed8] flex justify-center mb-8">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl md:text-[2rem] font-normal italic text-white leading-snug mb-8 px-4">
                        "The future belongs to those who believe in the beauty of their dreams."
                    </h3>
                    <p className="text-blue-400 font-semibold tracking-wide text-sm uppercase">— Eleanor Roosevelt</p>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 relative overflow-hidden bg-white border-y border-slate-100">
                <div className="container mx-auto px-4 max-w-[1200px] relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-[#0b1120] mb-6 tracking-tight">Why Join Secure IAS?</h2>
                        <div className="w-12 h-1 bg-[#195ed8] mx-auto rounded-full"></div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        {/* Foreground Images Grid */}
                        <div className="w-full lg:w-5/12 grid grid-cols-2 gap-4">
                            <img src="/business-women-signature-document.jpg" alt="Professional Guidance" className="w-full h-48 object-cover rounded-2xl shadow-md col-span-2" />
                            <img src="/bg-lbsnaa.jpg" alt="Academy Campus" className="w-full h-32 object-cover rounded-xl shadow-md" />
                            <img src="/group-four-south-asian-men-s-posed-business-meeting-cafe-indians-together-sign-important-documents-contract-study-work.jpg" alt="Student Group" className="w-full h-32 object-cover rounded-xl shadow-md object-top" />
                        </div>

                        {/* Features List */}
                        <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FeatureCard icon={<Users />} title="Best Faculties" desc="Top Delhi & India faculty members on board." />
                            <FeatureCard icon={<Compass />} title="Experienced Experts" desc="Mentors with a deep line of success in Civil Services." />
                            <FeatureCard icon={<BookOpen />} title="Personalised Mentorship" desc="1-on-1 guidance tailored to your unique journey." />
                            <FeatureCard icon={<Shield />} title="No Compromise" desc="Unwavering commitment to quality and results." />
                        </div>
                    </div>
                </div>
            </section>

            {/* Strategic Programs */}
            <section className="py-28 overflow-hidden relative bg-white">
                <div className="absolute inset-0 overflow-hidden">
                    <img src="/bg-police.jpg" alt="Police" className="w-full h-full object-cover object-center opacity-[0.05] mix-blend-multiply contrast-125 saturate-50 scale-105" />
                </div>
                <div className="absolute top-0 left-0 w-full h-[500px] bg-slate-50/80 border-b border-slate-100"></div>
                <div className="container mx-auto px-4 max-w-[1200px] relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-[#0b1120] mb-4 tracking-tight">Strategic Programs</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Structured pathways designed for every stage of your preparation journey.</p>
                    </div>

                    <div className="flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-6 lg:gap-0 lg:-mx-4 xl:-mx-8">
                        {/* Grad Card */}
                        <div className="w-full max-w-[380px] lg:w-1/3 z-10 lg:my-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col hover:border-blue-200 transition-colors overflow-hidden group">
                            <div className="h-40 overflow-hidden relative bg-slate-900 border-b border-slate-100">
                                <img src="/bg-students.jpg" alt="Students Studying" className="w-full h-full object-cover object-center opacity-95 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-emerald-500 text-white text-[0.6rem] font-bold px-2.5 py-1 rounded shadow-sm uppercase tracking-widest">Enrolling Now</span>
                                </div>
                                <div className="absolute top-4 right-4 z-10 text-white drop-shadow-md">
                                    <span className="bg-slate-900/60 text-white text-[0.7rem] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-wider backdrop-blur-sm">GS + Prelims</span>
                                </div>
                            </div>
                            <div className="p-8 lg:p-10 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-[#0b1120] mb-6 mt-2">Graduate 2027</h3>
                                <ul className="space-y-4 mb-10 flex-grow">
                                    {['12-Month Intensive', 'Daily 3.5-hr Session', 'GS, Essay, CSAT & PYQs', 'Comprehensive Mentorship'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-slate-600 text-[15px]">
                                            <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/courses/pg" className="w-full py-3.5 border border-[#195ed8] text-[#195ed8] font-bold rounded-lg hover:bg-blue-50 transition-colors text-sm text-center flex items-center justify-center">Details</Link>
                            </div>
                        </div>

                        {/* Popular Undergrad 2-Year Card */}
                        <div className="w-full max-w-[400px] lg:w-[40%] z-20 bg-[#195ed8] text-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(25,94,216,0.3)] transform lg:scale-[1.03] flex flex-col relative overflow-hidden group">
                            <div className="absolute inset-0 bg-blue-950 z-0 opacity-20">
                                <img src="/bg-karmashila.jpg.jpeg" alt="Academy Background" className="w-full h-full object-cover object-center mix-blend-overlay" />
                            </div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 z-0"></div>

                            <div className="p-8 lg:p-12 flex flex-col flex-grow relative z-10">
                                <div className="flex justify-between items-center mb-8 relative z-10">
                                    <span className="bg-white/20 text-white text-[0.6rem] font-bold px-2.5 py-1 rounded backdrop-blur-sm uppercase tracking-widest shadow-sm">Most Popular</span>
                                    <span className="text-blue-100 text-[0.7rem] font-bold uppercase tracking-wider backdrop-blur-sm">Foundation</span>
                                </div>
                                <h3 className="text-[1.75rem] font-extrabold mb-6 relative z-10 leading-tight">Undergrad 2-Year <br /><span className="text-blue-200 font-semibold">(2028)</span></h3>
                                <ul className="space-y-4 mb-10 flex-grow relative z-10">
                                    {['2-Year Comprehensive Plan', 'Focus on Basics & NCERTs', 'Special Mapping Sessions', 'Integrated CSAT Training'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-blue-50 text-[15px] font-medium">
                                            <CheckCircle2 size={18} className="text-blue-300 shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/courses/ug2" className="w-full py-4 bg-white text-[#195ed8] font-bold rounded-lg hover:bg-slate-50 transition-colors relative z-10 shadow-lg text-sm text-center flex items-center justify-center">Enroll Today</Link>
                            </div>
                        </div>

                        {/* Undergrad 3-Year Card */}
                        <div className="w-full max-w-[380px] lg:w-1/3 z-10 lg:my-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col hover:border-blue-200 transition-colors overflow-hidden group">
                            <div className="h-40 overflow-hidden relative bg-slate-900 border-b border-slate-100">
                                <img src="/bg-lbsnaa.jpg" alt="University" className="w-full h-full object-cover object-center opacity-95 contrast-105 saturate-100 group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-slate-800/80 text-white text-[0.6rem] font-bold px-2.5 py-1 rounded shadow-sm backdrop-blur-sm uppercase tracking-widest">Standard</span>
                                </div>
                                <div className="absolute top-4 right-4 z-10 text-white drop-shadow-md">
                                    <span className="bg-slate-900/60 text-white text-[0.7rem] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-wider backdrop-blur-sm">Long Term</span>
                                </div>
                            </div>
                            <div className="p-8 lg:p-10 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-[#0b1120] mb-6 mt-2">Undergrad 3-Year <span className="text-lg text-slate-500 font-medium block">(2029/30)</span></h3>
                                <ul className="space-y-4 mb-10 flex-grow">
                                    {['Full 3-Year Lifecycle', 'Prelims Crash Course Incl.', 'Dedicated Mains Revision', 'Yearly Assessment Series'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-slate-600 text-[15px]">
                                            <CheckCircle2 size={18} className="text-[#195ed8] shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/courses/ug3" className="w-full py-3.5 border border-[#195ed8] text-[#195ed8] font-bold rounded-lg hover:bg-blue-50 transition-colors text-sm text-center flex items-center justify-center">Details</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 max-w-6xl relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-[#0b1120] mb-6 tracking-tight">Get in Touch</h2>
                        <p className="text-lg text-slate-500 leading-relaxed">
                            Have questions about our civil services preparation programs? Our experts are here to guide you through your IAS journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                        {/* Left: Contact Form */}
                        <div className="lg:col-span-3 bg-white border border-slate-100 shadow-xl shadow-slate-200/40 rounded-3xl p-8 md:p-10">
                            <h3 className="text-2xl font-bold text-[#0b1120] mb-6">Send us an Inquiry</h3>
                            <form
                                className="space-y-6"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert("Thank you for your inquiry! Our counselors will contact you shortly.");
                                    e.target.reset();
                                }}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#0b1120]">Full Name</label>
                                        <input type="text" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8]" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#0b1120]">Email Address</label>
                                        <input type="email" required placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8]" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#0b1120]">Phone Number</label>
                                        <input type="tel" required placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8]" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#0b1120]">Subject</label>
                                        <select className="w-full bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] appearance-none">
                                            <option>Admissions Inquiry</option>
                                            <option>Mentorship Request</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#0b1120]">Message</label>
                                    <textarea rows="4" required placeholder="How can we help you today?" className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] resize-none"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2 text-[15px]">
                                    <Send size={18} /> Submit Inquiry
                                </button>
                            </form>
                        </div>

                        {/* Right: Contact Information */}
                        <div className="lg:col-span-2 flex flex-col gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-[#0b1120] mb-6">Department Contacts</h3>
                                <div className="space-y-6">
                                    <div className="flex gap-4 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                                        <div className="w-10 h-10 bg-[#195ed8] text-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                                            <GraduationCap size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#0b1120] text-[15px]">General Admissions</h4>
                                            <p className="text-slate-500 text-xs mb-1">For course details and enrolment</p>
                                            <Link to="/contact" className="text-[#195ed8] font-bold text-sm block hover:underline">+91 141 234 5678</Link>
                                            <a href="mailto:admissions@secureias.com" className="text-slate-500 text-xs hover:text-[#195ed8]">admissions@secureias.com</a>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="w-10 h-10 bg-white text-slate-600 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-slate-200">
                                            <HelpCircle size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#0b1120] text-[15px]">Student Support</h4>
                                            <p className="text-slate-500 text-xs mb-1">Existing student queries</p>
                                            <Link to="/contact" className="text-[#0b1120] font-bold text-sm block hover:underline">+91 141 234 5679</Link>
                                            <a href="mailto:support@secureias.com" className="text-slate-500 text-xs hover:text-[#195ed8]">support@secureias.com</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mt-auto relative overflow-hidden">
                                <MapPin className="text-[#195ed8] absolute -right-4 -top-4 w-24 h-24 opacity-5" />
                                <h3 className="text-lg font-bold text-[#0b1120] mb-2 flex items-center gap-2 relative z-10">
                                    Head Office
                                </h3>
                                <div className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed relative z-10">
                                    <MapPin size={16} className="text-[#195ed8] shrink-0 mt-0.5" />
                                    <p>Secure IAS Tower, 4th Floor, Tonk Road, Opposite Nehru Garden, Jaipur, Rajasthan - 302015</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA Banner */}
            <section className="py-24 px-4 bg-white">
                <div className="container mx-auto max-w-5xl bg-[#0f172a] rounded-[2rem] p-10 md:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-950 overflow-hidden">
                        <img src="/bg-lbsnaa.jpg" alt="LBSNAA" className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay contrast-125 saturate-50 scale-105" />
                    </div>
                    <div className="relative z-10 text-center lg:text-left max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">Start Your Journey Today</h2>
                        <p className="text-slate-400 text-lg">Speak with our expert counselors and get a personalized roadmap for your civil services preparation.</p>
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
                        <Link to="/contact" className="bg-[#195ed8] hover:bg-[#154cbd] text-white px-8 py-4 rounded-lg font-bold transition-colors w-full sm:w-auto text-center shadow-lg active:scale-95">
                            Call Now
                        </Link>
                        <button
                            onClick={() => alert("Request received! A counselor will call you back within 24 hours.")}
                            className="bg-white hover:bg-slate-50 text-[#0f172a] px-8 py-4 rounded-lg font-bold transition-colors shadow-lg w-full sm:w-auto text-center active:scale-95"
                        >
                            Request Callback
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-blue-50 text-[#195ed8] rounded-full flex items-center justify-center mb-6">
            {React.cloneElement(icon, { size: 28, strokeWidth: 1.5 })}
        </div>
        <h3 className="font-extrabold text-[#0b1120] text-lg mb-3">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-[200px]">{desc}</p>
    </div>
);

export default Home;
