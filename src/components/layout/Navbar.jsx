import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, User, Search, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Open Resources', path: '/open-resources' },
        { name: 'Webinars', path: '/webinars' },
        { name: 'Booklist', path: '/booklist' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* Top Notification Bar / Ticker */}
            <div className="bg-[#195ed8] text-white overflow-hidden py-1.5 z-[60] relative relative flex border-b border-[#124bb0]">
                <div className="flex animate-marquee whitespace-nowrap items-center text-[13px] font-semibold tracking-wide">
                    {Array(4).fill(0).map((_, i) => (
                        <div key={i} className="flex items-center">
                            <span className="text-white/40 mx-6 font-light">|</span>
                            <span className="flex items-center gap-2 text-white/90">
                                <span>📥</span> Download UPSC CSE 2024 Prelims Official Answer Key
                            </span>
                            <span className="text-white/40 mx-6 font-light">|</span>
                            <span className="flex items-center gap-2 text-white/90">
                                <span>📰</span> Daily 'The Hindu' Analysis Updated for Today
                            </span>
                            <span className="text-white/40 mx-6 font-light">|</span>
                            <span className="flex items-center gap-2 text-yellow-300">
                                <span>🏆</span> Congratulations to our 50+ selections
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <nav className="navbar border-b border-slate-100/80 bg-white/95 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">

                    {/* Custom Exact Logo Implementation */}
                    <Link to="/" className="flex items-center h-full group" style={{ textDecoration: 'none' }}>
                        <div className="h-16 flex items-center">
                            <img
                                src="/Secure_IAS_logo-updated.jpg (2).jpeg"
                                alt="Secure IAS Logo"
                                className="h-full w-auto object-contain brightness-105 contrast-105 group-hover:scale-[1.02] transition-transform duration-300"
                            />
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-8 xl:gap-10 font-semibold text-[15px]">
                        <Link to="/" className={`text-slate-700 hover:text-[#195ed8] transition-colors ${isActive('/') ? 'text-[#195ed8]' : ''}`}>Home</Link>
                        <Link to="/courses" className={`text-slate-700 hover:text-[#195ed8] transition-colors ${isActive('/courses') ? 'text-[#195ed8]' : ''}`}>Courses</Link>

                        {/* Resources Dropdown */}
                        <div className="relative group/nav py-8">
                            <Link to="/resources" className={`flex items-center gap-1 text-slate-700 hover:text-[#195ed8] transition-colors ${(location.pathname.includes('/resources') || location.pathname.includes('/webinars') || location.pathname.includes('/booklist')) ? 'text-[#195ed8]' : ''}`}>
                                Resources
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover/nav:rotate-180 transition-transform duration-200"><path d="m6 9 6 6 6-6" /></svg>
                            </Link>

                            {/* Hover Megamenu or Dropdown */}
                            <div className="absolute top-[calc(100%-1.5rem)] left-1/2 -translate-x-1/2 w-64 bg-white border border-slate-100 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 flex flex-col overflow-hidden py-2 translate-y-2 group-hover/nav:translate-y-0">
                                <Link to="/resources" className="px-5 py-3 text-sm font-semibold text-[#0b1120] hover:bg-slate-50 hover:text-[#195ed8] transition-colors border-b border-slate-100">Resources Hub Overview</Link>
                                <Link to="/open-resources" className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#195ed8] transition-colors">Daily PDFs & Mains</Link>
                                <Link to="/webinars" className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#195ed8] transition-colors">Strategy Webinars</Link>
                                <Link to="/booklist" className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#195ed8] transition-colors">UPSC Booklist</Link>
                            </div>
                        </div>

                        <Link to="/gallery" className={`text-slate-700 hover:text-[#195ed8] transition-colors ${isActive('/gallery') ? 'text-[#195ed8]' : ''}`}>Gallery</Link>
                        <Link to="/contact" className={`text-slate-700 hover:text-[#195ed8] transition-colors ${isActive('/contact') ? 'text-[#195ed8]' : ''}`}>Contact</Link>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-5">
                        {/* Search Bar matching mockup */}
                        <div className="relative group pr-2">
                            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#195ed8] transition-colors" />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                onKeyDown={(e) => e.key === 'Enter' && alert(`Searching for "${e.target.value}"...`)}
                                className="bg-slate-50/80 border border-slate-200 text-sm rounded-full pl-9 pr-4 py-2 w-56 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#195ed8] focus:bg-white transition-all placeholder:text-slate-400"
                            />
                        </div>

                        {/* Enroll Now Button instead of Profile Icon - based on main mockup */}
                        <Link
                            to="/contact"
                            className="bg-[#195ed8] text-white font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-[#154cbd] transition-colors shadow-sm whitespace-nowrap active:scale-95 text-center flex items-center justify-center"
                        >
                            Enrol Now
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-menu-btn mobile-only flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-50 transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={24} className="text-[#195ed8]" /> : <Menu size={24} className="text-slate-700" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <div className="container flex flex-col gap-2 py-4">
                            <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Home</Link>
                            <Link to="/courses" className={`mobile-nav-link ${isActive('/courses') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Courses</Link>

                            <div className="py-2">
                                <span className="text-slate-900 font-semibold mb-2 block">Resources</span>
                                <div className="flex flex-col pl-4 border-l-2 border-slate-100 gap-2">
                                    <Link to="/open-resources" className={`mobile-nav-link text-sm ${isActive('/open-resources') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Open Resources</Link>
                                    <Link to="/webinars" className={`mobile-nav-link text-sm ${isActive('/webinars') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Webinars</Link>
                                    <Link to="/booklist" className={`mobile-nav-link text-sm ${isActive('/booklist') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Booklist</Link>
                                </div>
                            </div>

                            <Link to="/gallery" className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Gallery</Link>
                            <Link to="/contact" className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}>Contact</Link>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;
