import React from "react";
import { Link } from "react-router-dom";
import { Share2, Mail } from "lucide-react";

export default function Footer() {
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: "Kerala Blood Network",
        text: "Save lives by joining or finding blood donors across Kerala.",
        url: window.location.origin,
      }).catch(console.error);
    } else {
      // Fallback
      alert("Link copied to clipboard: " + window.location.origin);
      navigator.clipboard.writeText(window.location.origin);
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto" id="app-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Brand Info */}
        <div className="flex flex-col items-start gap-4 max-w-sm">
          <div className="flex items-center gap-2 select-none">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center shadow-sm">
              <div className="w-2 h-3 bg-white rounded-full"></div>
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-800">
              BLOOD <span className="text-primary font-medium text-xs tracking-widest ml-1">CONNECT</span>
            </span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Connecting communities across Kerala for a safer, healthier future. Register as a donor or find a match in your district instantly.
          </p>
         
        </div>

        {/* Links Column Group */}
        <div className="grid grid-cols-2 gap-16 md:gap-24">
          <div className="flex flex-col gap-3">
            <span className="font-bold text-slate-900 tracking-widest uppercase text-xs mb-1">Company</span>
            <Link to="/" className="text-slate-500 hover:text-primary transition-colors text-sm">Home</Link>
            <Link to="/find" className="text-slate-500 hover:text-primary transition-colors text-sm">Find Blood</Link>
            <Link to="/register" className="text-slate-500 hover:text-primary transition-colors text-sm">Become a Donor</Link>
          </div>
          {/* <div className="flex flex-col gap-3">
            <span className="font-bold text-slate-900 tracking-widest uppercase text-xs mb-1">Legal</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-slate-500 hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-slate-500 hover:text-primary transition-colors text-sm">Terms of Service</a>
          </div> */}
        </div>

        {/* Socials / Action Column */}
        <div className="flex flex-col gap-4">
          <span className="font-bold text-slate-900 tracking-widest uppercase text-xs mb-1">Spread the Word</span>
          <div className="flex gap-4">
            <button 
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-100 hover:text-primary flex items-center justify-center text-slate-500 transition-all cursor-pointer" 
              title="Share Application"
            >
              <Share2 className="w-4 h-4" />
            </button>
            {/* <a 
              href="mailto:support@keralabloodnetwork.org" 
              className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-100 hover:text-primary flex items-center justify-center text-slate-500 transition-all" 
              title="Contact Us"
            >
              <Mail className="w-4 h-4" />
            </a> */}
          </div>
        </div>
      </div>

      {/* Copyright Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-12 pt-8 border-t border-slate-200 text-center">
        <p className="text-xs text-slate-400">
          © 2026 Kerala Blood Donor Network. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
