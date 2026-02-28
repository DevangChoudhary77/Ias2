import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Youtube, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer bg-[#0b1120] text-slate-300 py-16">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-block mb-6" style={{ textDecoration: 'none' }}>
                            <div className="flex flex-col items-start bg-white rounded flex-shrink-0 px-2 py-1">
                                <div className="flex items-center gap-1.5 h-8">
                                    <div className="relative w-7 h-7 flex items-center justify-center">
                                        <svg viewBox="0 0 100 100" className="w-full h-full">
                                            <path d="M 60 20 A 40 40 0 1 0 85 80" fill="none" stroke="#195ed8" strokeWidth="16" strokeLinecap="round" />
                                            <path d="M 60 20 L 60 40 L 40 30 Z" fill="#195ed8" />
                                            <path d="M 30 80 A 40 40 0 0 0 85 80" fill="none" stroke="#dc2626" strokeWidth="16" strokeLinecap="round" />
                                            <path d="M 85 80 L 70 80 L 77.5 60 Z" fill="#dc2626" />
                                            <circle cx="75" cy="15" r="8" fill="#dc2626" />
                                        </svg>
                                    </div>
                                    <span className="text-[#195ed8] font-[900] text-2xl tracking-tight leading-none">Secure</span>
                                    <div className="bg-[#a51c30] text-white font-[800] text-xl px-1.5 py-0.5 leading-none rounded-[1px] tracking-wide">
                                        IAS
                                    </div>
                                </div>
                                <span className="text-slate-600 uppercase text-[0.45rem] tracking-[0.3em] font-medium ml-7 -mt-0.5">Shaping Future</span>
                            </div>
                        </Link>
                        <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-sm">
                            Empowering future civil servants with the best-in-class strategy,
                            resources, and mentorship to conquer the UPSC Civil Services Examination.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="https://secureias.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#195ed8] hover:text-white transition-colors" aria-label="Website"><Globe size={18} /></a>
                            <a href="https://youtube.com/@secureias" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#195ed8] hover:text-white transition-colors" aria-label="YouTube"><Youtube size={18} /></a>
                            <a href="https://twitter.com/secureias" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-[#195ed8] hover:text-white transition-colors" aria-label="Twitter"><Twitter size={18} /></a>
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Platform</h4>
                        <ul className="footer-links">
                            <li><Link to="/courses">Course Catalog</Link></li>
                            <li><Link to="/webinars">Live Classes</Link></li>
                            <li><Link to="/open-resources">Test Series</Link></li>
                            <li><Link to="/courses">Mentorship</Link></li>
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Resources</h4>
                        <ul className="footer-links">
                            <li><Link to="/open-resources">Current Affairs</Link></li>
                            <li><Link to="/booklist">Study Material</Link></li>
                            <li><Link to="/webinars">Webinar Library</Link></li>
                            <li><Link to="/booklist">IAS Syllabus</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Support</h4>
                        <ul className="footer-links">
                            <li><Link to="/contact">Help Center</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><button onClick={() => alert("Redirecting to Secure IAS Student Portal...")} className="hover:text-white transition-colors">Student Portal</button></li>
                            <li><button onClick={() => alert("Opening Terms of Service...")} className="hover:text-white transition-colors">Terms of Service</button></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Secure IAS. All rights reserved.</p>
                    <div className="footer-legal">
                        <button onClick={() => alert("Opening Privacy Policy...")} className="hover:text-white transition-colors">Privacy Policy</button>
                        <button onClick={() => alert("Opening Cookie Policy...")} className="hover:text-white transition-colors">Cookie Policy</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
