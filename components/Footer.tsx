import React from 'react';
import { Activity, Linkedin, Mail } from 'lucide-react';

type Page = 'home' | 'product' | 'how-it-works' | 'pricing' | 'stories';

interface FooterProps {
  onNavigate?: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (page: Page, hash?: string) => {
    if (onNavigate) {
      onNavigate(page);
      if (hash) {
          setTimeout(() => {
              const el = document.querySelector(hash);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
      } else {
          window.scrollTo(0,0);
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-800 pb-12">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4 text-white">
            <div className="bg-blue-600 p-1.5 rounded-lg">
                <Activity size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight">ClinicAI</span>
          </div>
          <p className="max-w-xs">
            AI front desk & billing helper for small clinics and hospitals.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
            <h4 className="text-white font-bold mb-2">Platform</h4>
            <button onClick={() => handleLinkClick('product')} className="text-left hover:text-blue-400 transition-colors">What we do</button>
            <button onClick={() => handleLinkClick('stories')} className="text-left hover:text-blue-400 transition-colors">Stories</button>
            <button onClick={() => handleLinkClick('how-it-works')} className="text-left hover:text-blue-400 transition-colors">How it works</button>
            <button onClick={() => handleLinkClick('pricing')} className="text-left hover:text-blue-400 transition-colors">Pricing</button>
            <button onClick={() => handleLinkClick('home', '#for-clinics')} className="text-left hover:text-blue-400 transition-colors">For small clinics</button>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
             <h4 className="text-white font-bold mb-2">Connect</h4>
             <a href="#" className="hover:text-blue-400 transition-colors">Privacy & Terms</a>
             <div className="flex items-center gap-4 mt-2">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Mail size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Linkedin size={18} />
                </a>
             </div>
        </div>
      </div>
      
      <div className="container mx-auto pt-8 text-sm text-center md:text-left">
        &copy; {new Date().getFullYear()} ClinicAI Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;