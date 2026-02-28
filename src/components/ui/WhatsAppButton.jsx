import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    const phoneNumber = "911412345678"; // Using the general admissions number from the codebase
    const message = encodeURIComponent("Hello, I want to enquire about UPSC coaching.");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:bg-[#128C7E] transition-all duration-300 group flex items-center gap-3 active:scale-95"
            aria-label="Contact us on WhatsApp"
        >
            <div className="absolute right-full mr-3 bg-white text-[#0b1120] px-4 py-2 rounded-xl shadow-lg font-bold text-sm whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-x-2 group-hover:translate-x-0 border border-slate-100">
                Chat with our experts
            </div>
            <MessageCircle size={32} fill="currentColor" strokeWidth={1} />
        </a>
    );
};

export default WhatsAppButton;
