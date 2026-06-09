import { Award, Code2, Link2, Calendar, CheckCircle2, ShieldCheck, Flame, Medal } from 'lucide-react';
import { achievementsData, certificationsData } from '../data';

export default function Achievements() {
  const getAchievementIcon = (type: string) => {
    switch (type) {
      case 'leetcode':
        return <Code2 className="w-5 h-5 text-amber-500" />;
      case 'hackathon':
        return <Flame className="w-5 h-5 text-accent-neon animate-pulse" />;
      default:
        return <Medal className="w-5 h-5 text-accent-blue" />;
    }
  };

  const getAchievementBadgeColor = (type: string) => {
    switch (type) {
      case 'leetcode':
        return 'bg-amber-500/15 border-amber-500/30 text-amber-500';
      case 'hackathon':
        return 'bg-accent-neon/15 border-accent-neon/30 text-accent-neon';
      default:
        return 'bg-accent-blue/15 border-accent-blue/30 text-accent-blue';
    }
  };

  return (
    <section id="achievements" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] rounded-full bg-accent-neon/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="achievements-section-header" className="mb-16">
          <div className="flex items-center space-x-2 mb-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8]">
            <span className="text-accent-neon">04 //</span>
            <span>Accreditation Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Achievements & Credentials <span className="text-accent-blue font-mono font-normal">.cert</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-neon to-accent-blue mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: LeetCode & Hackathons Sprints */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-mono uppercase tracking-wider text-slate-300">
              ⚡ DSA Milestones & Hackathon Sprints
            </h3>

            <div className="space-y-4" id="achievements-timeline-list">
              {achievementsData.map((item) => (
                <div
                  key={item.id}
                  id={`achievement-row-${item.id}`}
                  className="glass-panel-glow rounded-2xl p-5 sm:p-6 flex gap-4 items-start relative border border-white/5 bg-[#19191E]/60"
                >
                  <div className={`p-3 rounded-xl border shrink-0 ${getAchievementBadgeColor(item.type)}`}>
                    {getAchievementIcon(item.type)}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {item.title}
                      </h4>
                      {item.metric && (
                        <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-accent-blue/15 border border-accent-blue/20 text-accent-blue font-mono">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-sans">
                      {item.description}
                    </p>
                    
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs text-accent-blue hover:text-accent-neon transition-colors pt-2 font-mono"
                        id={`${item.id}-leetcode-profile-btn`}
                      >
                        <Link2 className="w-3 h-3" />
                        <span>leetcode.com/YogeshRajput82</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Cisco Academy Certifications (Badge Cloud) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-mono uppercase tracking-wider text-slate-300">
              🛡️ Professional Cisco Academy Badges
            </h3>

            <div className="grid grid-cols-1 gap-4" id="certifications-grid-list">
              {certificationsData.map((cert) => (
                <div
                  key={cert.id}
                  className="relative group p-[1px] rounded-2xl bg-gradient-to-tr from-[#16161C] to-slate-900 hover:from-accent-neon/20 hover:to-accent-blue/20 transition-all duration-300 animate-none"
                >
                  <div className="bg-[#19191E] rounded-2xl p-5 sm:p-6 border border-white/5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-accent-blue shrink-0">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-accent-neon tracking-widest uppercase font-mono blog block">
                            {cert.issuer} Verified ACADEMY
                          </span>
                          <h4 className="text-sm font-extrabold text-white tracking-tight mt-0.5">
                            {cert.title}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-gray-400 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" /> Issued: {cert.date}
                      </span>
                      
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-[10px] font-bold text-accent-blue hover:text-accent-neon uppercase tracking-wider bg-accent-blue/5 px-2.5 py-1 rounded-lg border border-accent-blue/10 hover:border-accent-blue/20 transition-all"
                      >
                        <span>Verify Creds</span>
                        <Link2 className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro placement brief info card in cert column */}
            <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-accent-neon mt-6 bg-[#19191E]/60">
              <span className="text-accent-neon font-mono text-xs uppercase tracking-widest block mb-1.5 font-bold">Recruiter Highlight</span>
              <p className="text-gray-400 text-xs leading-relaxed font-sans">
                By taking Cisco Certified Network Associate training, I established critical software-level understanding in **Packet Switching**, **Routing Protocol Configurations**, and **Cyber Security Defenses**, strengthening my readiness for full-stack engineering environments.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
