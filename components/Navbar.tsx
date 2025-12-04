import React, { useState, useEffect } from 'react';
import { Menu, X, Activity } from 'lucide-react';

type Page = 'home' | 'product' | 'how-it-works' | 'pricing' | 'stories';

interface NavbarProps {
  onNavigate?: (page: Page) => void;
  currentPage?: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage = 'home' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page, hash?: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
    setMobileMenuOpen(false);
    
    if (hash) {
      // Small timeout to allow page render before scrolling
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
        window.scrollTo(0, 0);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleNavClick('home')}
        >
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <Activity size={24} />
          </div>
          <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-800'}`}>
            ClinicAI
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => handleNavClick('product')}
            className={`font-medium transition-colors ${currentPage === 'product' ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-blue-600'}`}
          >
            What we do
          </button>
          
          <button 
             onClick={() => handleNavClick('stories')} 
             className={`font-medium transition-colors ${currentPage === 'stories' ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-blue-600'}`}
          >
            Stories
          </button>

          <button 
            onClick={() => handleNavClick('how-it-works')} 
            className={`font-medium transition-colors ${currentPage === 'how-it-works' ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-blue-600'}`}
          >
            How it works
          </button>
          
          <button 
             onClick={() => handleNavClick('pricing')} 
             className={`font-medium transition-colors ${currentPage === 'pricing' ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-blue-600'}`}
          >
            Pricing
          </button>
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm hover:shadow-md">
            Get a demo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 flex flex-col p-4 gap-4">
          <button onClick={() => handleNavClick('product')} className="text-left text-slate-700 font-medium">What we do</button>
          <button onClick={() => handleNavClick('stories')} className="text-left text-slate-700 font-medium">Stories</button>
          <button onClick={() => handleNavClick('how-it-works')} className="text-left text-slate-700 font-medium">How it works</button>
          <button onClick={() => handleNavClick('pricing')} className="text-left text-slate-700 font-medium">Pricing</button>
          <button className="bg-blue-600 text-white w-full py-3 rounded-lg font-medium">
            Get a demo
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;