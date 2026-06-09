import React, { useState, useEffect } from 'react';
import { ArrowRight, FileText, Github, Linkedin, Mail, MapPin, Database, Award, Briefcase, Sparkles, X, Check, Cpu } from 'lucide-react';
import { personalDetails } from '../data';
import ParticleBackground from './ParticleBackground';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Recruiter Matcher Hub States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [selectedRole, setSelectedRole] = useState('Full Stack');
  const [matchResult, setMatchResult] = useState<{
    company: string;
    role: string;
    percentage: number;
    bullets: string[];
  } | null>(null);

  const roles = personalDetails.roles;

  const handleSynthesize = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCompany = companyName.trim() || 'Your Team';
    let recommendations: string[] = [];
    let matchPercentage = 95;

    if (selectedRole === 'Java Backend / DSA') {
      recommendations = [
        'Rigorous Algorithms: Solved 300+ problems on LeetCode with dynamic programming, graphs, and search strategies.',
        'Core OOP & Structs: Deep understanding of Java collections, inheritance models, exception styling, and memory optimization.',
        'Network Layer Foundation: Configured protocol switches & packet routing frameworks with Cisco CCNA training.'
      ];
      matchPercentage = 98;
    } else if (selectedRole === 'Full Stack Web') {
      recommendations = [
        'Reactive Architecture: Experienced with React 18, state management, Vite, and tailwind fluid responsive systems.',
        'End-to-End Sandbox: Designed an automated Interview-AI evaluation engine using modular typescript servers.',
        'Secure Interfacing: Safe token verification (JWT) and lazy client initialization patterns.'
      ];
      matchPercentage = 97;
    } else if (selectedRole === 'React Frontend') {
      recommendations = [
        'Performance Optimization: Smooth motion layouts, particle rendering over Canvas, and proper dependency cleaning.',
        'Responsive Precision: Multi-viewport grids styled with meticulous negative space and visual semantic badges.',
        'State Machinery: Handled robust local caches, typing transitions, and interactive mock state engines.'
      ];
      matchPercentage = 96;
    } else {
      recommendations = [
        'Relational Databases: Fluent in schemas, query design, and indexing operations.',
        'Cisco Academy Certifications: Certified foundation in Network switching, cyber defenses, and systems.',
        'Fast-paced hackathons: Delivered 5+ hackathon sprints turning critical specifications to live systems within 48 hours.'
      ];
      matchPercentage = 95;
    }

    setMatchResult({
      company: cleanCompany,
      role: selectedRole,
      percentage: matchPercentage,
      bullets: recommendations
    });
  };

  const composeMailUrl = () => {
    if (!matchResult) return '#';
    const subject = encodeURIComponent(`Interview Invitation: ${matchResult.company} x Yogesh Kumar`);
    const body = encodeURIComponent(
      `Hi Yogesh,\n\nWe matched your profile for the ${matchResult.role} role at ${matchResult.company} via your Dynamic Matcher Tool.\n\nWe're highly impressed by your results (${matchResult.percentage}% Match Rate, 300+ LeetCode problems solved, 5+ Hackathons joined).\n\nLet's get in touch to discuss potential placements!\n\nBest regards,\n`
    );
    return `mailto:${personalDetails.email}?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      const currentFullText = roles[roleIndex];
      
      if (!isDeleting) {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
        setTypingSpeed(100); // normal typing speed

        if (typedText === currentFullText) {
          // Pause at the end of the typed word
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 2000);
          return;
        }
      } else {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
        setTypingSpeed(50); // faster deletion

        if (typedText === '') {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, roles, typingSpeed]);

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-gradient-to-b from-[#0A0A0C] via-[#121217] to-[#0A0A0C]"
    >
      {/* Particle Overlay */}
      <ParticleBackground />

      {/* Radiant Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full bg-accent-blue/10 blur-[100px] -z-10 animate-pulse duration-5000" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] lg:w-[450px] lg:h-[450px] rounded-full bg-accent-neon/10 blur-[100px] -z-10 animate-ping duration-[8000ms] opacity-50" />
      <div className="absolute top-1/2 left-2/3 w-[200px] h-[200px] rounded-full bg-accent-blue/5 blur-[80px] -z-10" />

      {/* Content wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-16 flex flex-col items-center justify-center text-center">
        
        {/* Placement Status Badge */}
        <div 
          id="status-badge"
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-accent-neon/10 border border-accent-neon/20 text-accent-neon font-mono text-xs uppercase tracking-wider mb-8 animate-bounce"
        >
          <span className="w-2 h-2 rounded-full bg-accent-neon animate-pulse" />
          <span>Actively Targeting Placements (2027 batch)</span>
        </div>

        {/* Introduction text */}
        <p className="font-mono text-sm sm:text-base text-accent-blue uppercase tracking-[0.25em] mb-4 font-semibold">
          Hello World, I am
        </p>

        {/* Name with stunning gradient */}
        <h1 
          id="candidate-hero-name"
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
        >
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            {personalDetails.name}
          </span>
        </h1>

        {/* Animated role title */}
        <div className="h-12 sm:h-16 flex items-center justify-center mb-8">
          <p className="text-xl sm:text-3xl lg:text-4xl font-medium text-slate-300">
            I am a <span className="font-semibold typing-cursor border-r-2 border-transparent pr-1 bg-gradient-to-r from-[#00D1FF] to-[#00FF9C] bg-clip-text text-transparent">{typedText}</span>
          </p>
        </div>

        {/* Short bio and education tags */}
        <p className="max-w-2xl text-slate-400 text-sm sm:text-base lg:text-lg tracking-wide leading-relaxed mb-10">
          Final-year Computer Science student specializing in building high-performance, robust full-stack applications. Fluent in Java and modern web ecosystems with <span className="text-accent-blue font-semibold font-mono">300+ solved DSA problems</span> and <span className="text-accent-neon font-semibold font-mono">5+ active hackathon builds</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full max-w-sm justify-center">
          <button
            id="hero-cta-view-projects"
            onClick={() => handleScrollTo('#projects')}
            className="flex-1 px-8 py-4 rounded-xl text-sm font-bold tracking-wide uppercase text-black bg-[#00FF9C] hover:bg-[#00E58B] transition-all duration-300 shadow-[0_4px_20px_rgba(0,255,156,0.35)] hover:shadow-[0_4px_30px_rgba(0,255,156,0.5)] transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            id="hero-cta-recruiter-matcher"
            onClick={() => {
              setIsModalOpen(true);
              setMatchResult(null);
            }}
            className="flex-1 px-8 py-4 rounded-xl text-sm font-semibold tracking-wide uppercase text-slate-200 hover:text-white bg-[#19191E] border border-accent-blue/30 hover:border-accent-blue/60 hover:bg-slate-800 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Briefcase className="w-4 h-4 text-accent-blue animate-pulse" />
            <span>Match Your Stack</span>
          </button>
        </div>

        {/* Quick Social Contacts & Info */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400 font-mono">
          <a
            href={personalDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-social-github"
            className="flex items-center space-x-1.5 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4 text-slate-400" />
            <span>GitHub</span>
          </a>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <a
            href={personalDetails.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-social-linkedin"
            className="flex items-center space-x-1.5 hover:text-white transition-colors"
          >
            <Linkedin className="w-4 h-4 text-[#00D1FF]" />
            <span>LinkedIn</span>
          </a>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <a
            href={`mailto:${personalDetails.email}`}
            id="hero-social-email"
            className="flex items-center space-x-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4 text-[#00FF9C]" />
            <span>{personalDetails.email}</span>
          </a>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="flex items-center space-x-1 hover:text-white transition-colors">
            <MapPin className="w-4 h-4 text-rose-500" />
            <span>{personalDetails.location}</span>
          </span>
        </div>

      </div>

      {/* Decorative Slide Down Trigger */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer opacity-75 hover:opacity-100 transition-opacity" onClick={() => handleScrollTo('#about')}>
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-1">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-600 p-1 flex justify-center">
          <div className="w-1 h-2 rounded-full bg-accent-blue animate-bounce" />
        </div>
      </div>

      {/* Recruiter Fast-Pass Fit Matcher modal */}
      {isModalOpen && (
        <div 
          id="recruiter-matcher-modal"
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <div className="relative bg-[#121217] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl shadow-black/90 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-[#19191E] flex justify-between items-center">
              <div className="flex items-center space-x-2.5">
                <Cpu className="w-6 h-6 text-accent-neon animate-pulse" />
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">Recruiter Fast-Pass</h3>
                  <p className="text-[10px] text-gray-400 font-mono">Custom Fits Synthesized Live</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setMatchResult(null);
                }}
                className="p-1 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white text-xs font-mono transition-colors cursor-pointer"
              >
                [CLOSE]
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6 bg-[#121217] max-h-[75vh] overflow-y-auto">
              <form onSubmit={handleSynthesize} className="space-y-4 text-left">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold mb-2">
                    Step 1: Enter Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Google, Stripe, G.L. Bajaj"
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-blue font-mono tracking-tight"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-[#94a3b8] font-bold mb-2">
                    Step 2: Select Your Open Engineering Role
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-accent-blue font-mono tracking-tight cursor-pointer"
                  >
                    <option value="Full Stack Web">Full Stack Web (React & Webservers)</option>
                    <option value="Java Backend / DSA">Java Backend (Core Java, OOP & Algorithms)</option>
                    <option value="React Frontend">React Frontend (Interactive Apps & Animations)</option>
                    <option value="General Software Engineering">General Software (Cisco Net, Database & Sprints)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-accent-blue text-black font-extrabold hover:opacity-90 transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Synthesize Synergy Fit Profile</span>
                </button>
              </form>

              {matchResult && (
                <div className="space-y-4 border-t border-white/5 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-300 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#94a3b8] font-mono font-bold">Matched Profile</span>
                    <div className="flex items-center space-x-1 bg-accent-neon/15 px-2.5 py-1 rounded border border-accent-neon/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-neon animate-pulse" />
                      <span className="text-[10px] font-mono text-accent-neon uppercase tracking-widest font-extrabold">{matchResult.percentage}% Match</span>
                    </div>
                  </div>

                  <div className="bg-[#0A0A0C]/85 rounded-2xl p-5 border border-white/5 space-y-3">
                    <div className="text-white font-extrabold font-mono tracking-tight text-sm border-b border-white/5 pb-2">
                      💼 Fit Profile to {matchResult.company}
                    </div>
                    <ul className="space-y-2 text-slate-350 leading-relaxed text-xs">
                      {matchResult.bullets.map((bullet, idx) => {
                        const colonIdx = bullet.indexOf(':');
                        const title = bullet.substring(0, colonIdx);
                        const desc = bullet.substring(colonIdx + 1);
                        return (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-accent-neon shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-100">{title}:</strong>{desc}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <a
                    href={composeMailUrl()}
                    className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-accent-blue to-accent-neon text-black hover:opacity-90 transition duration-200 flex items-center justify-center gap-2 cursor-pointer text-center font-extrabold shadow-lg shadow-black/80"
                  >
                    <Mail className="w-4 h-4 text-black" />
                    <span>Send Interview Invite (Pre-composed Email)</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
