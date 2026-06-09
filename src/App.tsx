import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { Terminal, Code2, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalDetails } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor Active Sections to Highlight in Navbar
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'achievements', 'contact'];
    
    const handleScroll = () => {
      // Show/Hide top scroll trigger button
      setShowScrollTop(window.scrollY > 500);

      const scrollPosition = window.scrollY + 200; // Offset

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial run
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-slate-100 flex flex-col font-sans selection:bg-accent-neon/30 selection:text-white antialiased">
      {/* Sticky Top Header Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Single Page Layout Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Footer Block */}
      <footer className="border-t border-white/5 bg-[#08080A] py-12 relative z-10 text-xs sm:text-sm text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Left Copyright */}
            <div className="flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-accent-neon" />
              <span>&copy; {new Date().getFullYear()} Yogesh Kumar. All Rights Reserved.</span>
            </div>

            {/* Middle tagline */}
            <div className="text-[11px] text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <span>B.Tech Computer Science Placements Batch</span>
              <Terminal className="w-3 h-3 text-accent-blue" />
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-4">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition duration-200"
                id="footer-github"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition duration-200"
                id="footer-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalDetails.email}`}
                className="hover:text-white transition duration-200"
                id="footer-email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </footer>

      {/* Back to Top Floating Arrow */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          id="floating-scroll-top-btn"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 hover:border-accent-neon/30 text-slate-400 hover:text-accent-neon shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer animate-in fade-in zoom-in-50 duration-200"
          title="Scroll upwards to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
