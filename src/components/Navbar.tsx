import { useState, useEffect } from 'react';
import { Menu, X, Terminal, Code2 } from 'lucide-react';
import { personalDetails } from '../data';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: '#home' },
    { name: 'About', id: '#about' },
    { name: 'Skills', id: '#skills' },
    { name: 'Projects', id: '#projects' },
    { name: 'Experience & Achievements', id: '#achievements' },
    { name: 'Contact', id: '#contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0C]/85 backdrop-blur-md py-4 border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('#home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-accent-blue via-teal-600 to-accent-neon p-[1.5px] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#19191E] rounded-lg flex items-center justify-center">
                <Code2 className="w-5 h-5 text-accent-blue group-hover:text-accent-neon transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-tight text-sm sm:text-base flex items-center gap-1">
                Yogesh <span className="text-accent-blue">Kumar</span>
                <Terminal className="w-3.5 h-3.5 text-accent-neon animate-pulse" />
              </span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">B.Tech CS / IT</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id.replace('#', '');
              return (
                <button
                  key={item.name}
                  id={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tracking-tight transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-white/5 border border-white/10 shadow-[0_0_15px_-3px_rgba(0,255,156,0.25)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <a
              href={`mailto:${personalDetails.email}`}
              id="cta-email-nav"
              className="ml-4 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest text-black bg-gradient-to-r from-accent-blue to-accent-neon hover:from-accent-blue/90 hover:to-accent-neon/80 transition-all duration-300 shadow-[0_0_20px_-5px_rgba(0,255,156,0.4)]"
            >
              Get In Touch
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-slate-850 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-nav-panel"
        className={`md:hidden absolute top-full left-0 right-0 bg-[#0A0A0C]/95 backdrop-blur-lg border-b border-white/5 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100 py-4 visible' : 'opacity-0 scale-y-0 h-0 overflow-hidden pointer-events-none'
        }`}
      >
        <div className="px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id.replace('#', '');
            return (
              <button
                key={item.name}
                id={`mobile-nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'text-white bg-accent-neon/10 border-l-4 border-accent-neon'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </button>
            );
          })}
          <div className="pt-4 px-4">
            <a
              href={`mailto:${personalDetails.email}`}
              id="mobile-cta-email"
              className="block w-full text-center py-2.5 rounded-lg text-sm font-semibold uppercase tracking-widest text-[#0A0A0C] bg-gradient-to-r from-accent-blue to-accent-neon"
            >
              Email Yogesh
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
