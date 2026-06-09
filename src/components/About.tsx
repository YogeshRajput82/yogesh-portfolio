import { GraduationCap, Award, Compass, Heart, Calendar, Bookmark } from 'lucide-react';
import { personalDetails } from '../data';
import profileAvatar from '../assets/images/yogesh_profile_avatar_1780996503435.png';

export default function About() {
  const whyHireMe = [
    {
      icon: <Award className="w-5 h-5 text-accent-neon" />,
      title: 'Competitive Algorithmic Thinker',
      description: 'Solved 300+ structural questions on LeetCode. Refined skills in Arrays, DP, and complex graph patterns.'
    },
    {
      icon: <Compass className="w-5 h-5 text-accent-blue" />,
      title: 'Full Stack Integration',
      description: 'Competent with building unified systems (like Interview-AI) using React, Express, and secure authentication tokens.'
    },
    {
      icon: <Heart className="w-5 h-5 text-accent-neon" />,
      title: 'Consistent Hackathon Hacker',
      description: 'Committed to 5+ hackathon sprints turning requirements into real-world applications within 36-48 hours.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] rounded-full bg-accent-neon/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="about-section-header" className="mb-16">
          <div className="flex items-center space-x-2 mb-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8]">
            <span className="text-accent-neon">01 //</span>
            <span>About Candidate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Professional Profile <span className="text-accent-blue font-mono">.info</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-neon mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Avatar & Character Spec */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col items-center">
            <div className="relative group p-[2px] rounded-full bg-gradient-to-tr from-accent-blue to-accent-neon shadow-xl shadow-black/40">
              {/* Outer hover pulse effect */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent-blue to-accent-neon blur-md opacity-30 group-hover:opacity-60 transition duration-500" />
              
              <div className="relative bg-[#19191E] rounded-full overflow-hidden p-2.5 w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                <img
                  src={profileAvatar}
                  alt={`${personalDetails.name} profile portrait`}
                  referrerPolicy="no-referrer"
                  className="rounded-full w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  id="about-profile-image"
                />
              </div>
            </div>

            {/* Quick stats grid below image */}
            <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-sm">
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl font-extrabold font-mono text-accent-neon font-bold">5+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-mono">Hackathons Joined</span>
              </div>
              <div className="glass-panel rounded-xl p-4 text-center">
                <span className="block text-2xl font-extrabold font-mono text-accent-blue font-bold">300+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-mono">LeetCode Solved</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Education & Goals */}
          <div className="lg:col-span-12 xl:col-span-7 flex flex-col space-y-8">
            
            {/* Bio Card */}
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8" id="about-card-bio">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-accent-blue font-mono text-base">&gt;</span> Who is Yogesh Kumar?
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                {personalDetails.bio}
              </p>
              
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-accent-blue font-mono mb-2">
                  [Placement Career Objective]
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed italic">
                  &ldquo;{personalDetails.careerGoal}&rdquo;
                </p>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8" id="about-card-education">
              <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent-neon" /> Academic Foundation
              </h3>
              
              <div className="relative border-l border-white/10 ml-3 pl-6 space-y-4">
                {/* Timeline node */}
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-accent-neon ring-4 ring-accent-neon/20" />
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                  <div>
                    <h4 className="text-base font-bold text-white tracking-tight">
                      {personalDetails.education.degree}
                    </h4>
                    <p className="text-slate-300 text-sm mt-1">
                      {personalDetails.education.institute}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-400 font-mono">
                      <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded">
                        <Calendar className="w-3.5 h-3.5 text-accent-neon" /> {personalDetails.education.duration}
                      </span>
                      <span className="flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded">
                        <Bookmark className="w-3.5 h-3.5 text-accent-blue" /> CS & IT Specialization
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Yogesh Card */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#596985] font-mono font-bold">Why Hire Me</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {whyHireMe.map((item, index) => (
                  <div key={index} className="glass-panel rounded-xl p-4 flex flex-col justify-between">
                    <div className="mb-4 p-2 bg-white/5 rounded-lg w-fit">
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-white mb-1">{item.title}</h5>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
