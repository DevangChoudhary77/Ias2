import React from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, GraduationCap } from 'lucide-react';

const Contact = () => {
    return (
        <div className="bg-white min-h-screen pt-12 pb-24">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-[3.25rem] font-extrabold text-[#0b1120] mb-6 tracking-tight">Get in Touch</h1>
                    <p className="text-lg text-slate-500 leading-relaxed">
                        Whether you have a question about our programs, admissions process, or need counseling for your UPSC preparation, our team is ready to answer all your questions.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

                    {/* Left: Contact Form */}
                    <div className="lg:col-span-3 bg-white border border-slate-100 shadow-xl shadow-slate-200/40 rounded-3xl p-8 md:p-10">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#0b1120]">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#0b1120]">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#0b1120]">Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#0b1120]">Subject</label>
                                    <select className="w-full bg-slate-50 border border-slate-200 text-slate-600 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all appearance-none">
                                        <option>Admissions Inquiry</option>
                                        <option>Mentorship Request</option>
                                        <option>Technical Support</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-[#0b1120]">Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="How can we help you today?"
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all placeholder:text-slate-400 resize-none"
                                ></textarea>
                            </div>

                            <button type="button" className="w-full bg-[#195ed8] hover:bg-[#154cbd] text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 text-[15px]">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </div>

                    {/* Right: Contact Information */}
                    <div className="lg:col-span-2 flex flex-col gap-10">
                        {/* Departments */}
                        <div>
                            <h3 className="text-2xl font-bold text-[#0b1120] mb-6">Our Departments</h3>

                            <div className="space-y-8">
                                <DepartmentRow
                                    icon={<GraduationCap />}
                                    title="Admissions"
                                    email="admissions@secureias.com"
                                    phone="+91 98765 00001"
                                />
                                <DepartmentRow
                                    icon={<HelpCircle />}
                                    title="Academic Support"
                                    email="support@secureias.com"
                                    phone="+91 98765 00002"
                                />
                                <DepartmentRow
                                    icon={<Mail />}
                                    title="General Inquiry"
                                    email="hello@secureias.com"
                                    phone="+91 98765 00003"
                                />
                            </div>
                        </div>

                        {/* Location */}
                        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex-grow">
                            <h3 className="text-xl font-bold text-[#0b1120] mb-4 flex items-center gap-2">
                                <MapPin className="text-[#195ed8]" size={20} />
                                Visit Our Campus
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                                Secure IAS Academy<br />
                                3rd Floor, Elite Tower, Ashok Nagar<br />
                                Hyderabad, Telangana 500020<br />
                                India
                            </p>

                            {/* Placeholder for Map Graphic */}
                            <div className="w-full h-32 bg-blue-950 rounded-xl overflow-hidden relative shadow-inner border border-slate-200">
                                <img src="/bg-karmashila.jpg" alt="Map Location" className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay contrast-125 saturate-50" />
                                <div className="absolute inset-0 flex items-center justify-center text-[#195ed8] font-bold text-sm bg-white/80 backdrop-blur-sm shadow-sm transition-colors hover:bg-white/90 cursor-pointer">
                                    Open in Google Maps
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

const DepartmentRow = ({ icon, title, email, phone }) => (
    <div className="flex gap-4 group">
        <div className="w-12 h-12 bg-blue-50 text-[#195ed8] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-[#195ed8] group-hover:text-white transition-all duration-300 shadow-sm border border-blue-100">
            {React.cloneElement(icon, { size: 20 })}
        </div>
        <div>
            <h4 className="font-bold text-[#0b1120] mb-1 text-[15px]">{title}</h4>
            <div className="flex flex-col gap-1">
                <a href={`mailto:${email}`} className="text-slate-500 text-sm hover:text-[#195ed8] transition-colors font-medium">{email}</a>
                <span className="text-slate-500 text-sm font-medium">{phone}</span>
            </div>
        </div>
    </div>
);

export default Contact;
