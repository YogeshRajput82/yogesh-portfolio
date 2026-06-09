import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, ShieldAlert } from 'lucide-react';
import { personalDetails } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sendEmailSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setErrorMsg('Please complete all required fields (*).');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      {/* Glow items */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[100px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-accent-neon/5 blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="contact-section-header" className="mb-16">
          <div className="flex items-center space-x-2 mb-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8]">
            <span className="text-accent-neon">05 //</span>
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Establish Contact <span className="text-accent-blue font-mono font-normal">.connect</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-neon mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Coordinates Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 space-y-8 bg-[#16161C]/80 border border-white/5 shadow-xl" id="contact-coordinates-card">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Contact Information</h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">Reach out via standard portals. Let&rsquo;s collaborate!</p>
              </div>

              <div className="space-y-6">
                
                {/* Email item */}
                <a
                  href={`mailto:${personalDetails.email}`}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition duration-200 group"
                  id="coords-email-link"
                >
                  <div className="p-3 rounded-xl bg-accent-blue/10 border border-accent-blue/20 text-accent-blue group-hover:scale-110 transition duration-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Direct Email</span>
                    <span className="text-base font-bold text-slate-100 block break-all font-mono mt-0.5">{personalDetails.email}</span>
                  </div>
                </a>

                {/* Phone item */}
                <a
                  href={`tel:${personalDetails.phone}`}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition duration-200 group"
                  id="coords-phone-link"
                >
                  <div className="p-3 rounded-xl bg-accent-neon/10 border border-accent-neon/20 text-accent-neon group-hover:scale-110 transition duration-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Mobile Contact</span>
                    <span className="text-base font-bold text-slate-100 block font-mono mt-0.5">{personalDetails.phone}</span>
                  </div>
                </a>

                {/* Location item */}
                <div className="flex items-start gap-4 p-3 h-auto">
                  <div className="p-3 rounded-xl bg-[#25252E] border border-white/5 text-slate-300 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Current Location</span>
                    <span className="text-base font-bold text-slate-100 block mt-0.5">{personalDetails.location}</span>
                  </div>
                </div>

              </div>

              {/* Socials Cloud */}
              <div className="pt-6 border-t border-white/5 flex items-center gap-3">
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition duration-300 flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider cursor-pointer"
                  id="coords-github-social"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition duration-300 flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider cursor-pointer"
                  id="coords-linkedin-social"
                >
                  <Linkedin className="w-4 h-4 text-accent-blue" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Recruiter Feedback Form */}
          <div className="lg:col-span-7">
            <form
              id="recruit-contact-form"
              onSubmit={sendEmailSimulation}
              className="glass-panel-glow rounded-3xl p-6 sm:p-8 space-y-6 relative bg-[#16161C]/80 border border-white/5 shadow-xl"
            >
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Direct Messaging Terminal</h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">Send queries instantly. Solves standard submission pipelines.</p>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400 font-mono">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-3 p-4 bg-accent-neon/15 border border-accent-neon/20 rounded-xl text-xs sm:text-sm text-accent-neon font-sans animate-in fade-in zoom-in-95 duration-200">
                  <CheckCircle className="w-5 h-5 text-accent-neon shrink-0" />
                  <div>
                    <strong className="block text-white font-semibold">Message Dispatched!</strong>
                    <span>Thank you. Yogesh Kumar will respond to your placement query shortly.</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-mono font-bold mb-2">
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-neon focus:ring-1 focus:ring-accent-neon transition font-mono tracking-tight"
                    id="contact-input-name"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-mono font-bold mb-2">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="type"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="employer@company.com"
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-neon focus:ring-1 focus:ring-accent-neon transition font-mono tracking-tight"
                    id="contact-input-email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-400 font-mono font-bold mb-2">
                  Subject / Organization
                </label>
                <input
                  type="text"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="e.g. Software Placement Pitch at G.L. Bajaj"
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-neon focus:ring-1 focus:ring-accent-neon transition font-mono tracking-tight"
                  id="contact-input-subject"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-400 font-mono font-bold mb-2">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Type your placement invitation or general message notes here..."
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-neon focus:ring-1 focus:ring-accent-neon transition font-sans leading-relaxed"
                  id="contact-input-message"
                />
              </div>

              <button
                type="submit"
                id="contact-submit-btn"
                disabled={loading}
                className="w-full py-4 rounded-xl text-sm font-semibold tracking-wide uppercase text-black bg-gradient-to-r from-accent-blue via-accent-blue to-accent-neon hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-98 font-bold"
              >
                <Send className="w-4 h-4 shrink-0 text-black" />
                <span>{loading ? 'Transmitting Signals...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
