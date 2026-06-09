import { useState } from 'react';
import { Code, Layout, Server, Database, Wrench, Sparkles } from 'lucide-react';
import { skillsData } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = [
    { name: 'All', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Languages', icon: <Code className="w-4 h-4 text-accent-blue" /> },
    { name: 'Frontend', icon: <Layout className="w-4 h-4 text-accent-neon" /> },
    { name: 'Backend', icon: <Server className="w-4 h-4 text-accent-blue" /> },
    { name: 'Databases', icon: <Database className="w-4 h-4 text-accent-neon" /> },
    { name: 'Tools', icon: <Wrench className="w-4 h-4 text-amber-400" /> }
  ];

  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeTab);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Languages': return 'border-l-accent-blue text-accent-blue bg-accent-blue/10';
      case 'Frontend': return 'border-l-accent-neon text-accent-neon bg-accent-neon/10';
      case 'Backend': return 'border-l-accent-blue text-accent-blue bg-accent-blue/10';
      case 'Databases': return 'border-l-accent-neon text-accent-neon bg-accent-neon/10';
      case 'Tools': return 'border-l-amber-500 text-amber-400 bg-amber-500/10';
      default: return 'border-l-slate-500 text-slate-400 bg-slate-500/10';
    }
  };

  const getBarColor = (cat: string) => {
    switch (cat) {
      case 'Languages': return 'from-[#00D1FF] to-cyan-400';
      case 'Frontend': return 'from-[#00FF9C] to-emerald-400';
      case 'Backend': return 'from-[#00D1FF] to-teal-500';
      case 'Databases': return 'from-[#00FF9C] to-[#00D1FF]';
      case 'Tools': return 'from-amber-600 to-amber-400';
      default: return 'from-slate-600 to-slate-400';
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-accent-neon/5 blur-[125px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-0 w-[300px] h-[300px] rounded-full bg-accent-blue/5 blur-[125px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="skills-section-header" className="mb-16">
          <div className="flex items-center space-x-2 mb-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8]">
            <span className="text-accent-neon">02 //</span>
            <span>Skill Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Technical Stack <span className="text-accent-blue font-mono">.json</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-neon to-accent-blue mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div 
          id="skills-categories-tabs"
          className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none"
        >
          {categories.map((tab) => (
            <button
              key={tab.name}
              id={`skills-tab-${tab.name.toLowerCase()}`}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeTab === tab.name
                  ? 'bg-slate-900 border border-accent-neon/30 text-white shadow-[0_0_15px_rgba(0,255,156,0.15)] scale-102'
                  : 'bg-white/5 border border-transparent text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Grouped Displays / Grid */}
        <div 
          id="skills-progress-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className={`glass-panel-glow border-l-4 rounded-r-xl rounded-l-md p-5 flex flex-col justify-between ${getCategoryColor(skill.category)}`}
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center space-x-2.5">
                  <span className="font-bold text-white tracking-tight sm:text-lg">
                    {skill.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/5 font-mono text-slate-300">
                    {skill.category}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold opacity-80">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar structure */}
              <div className="w-full h-2 bg-[#121217] rounded-full overflow-hidden p-[1px] border border-white/5">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out ${getBarColor(skill.category)}`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* General Summary / Badge Cloud for Placement Highlight */}
        <div className="mt-12 glass-panel rounded-2xl p-6 sm:p-8 border border-white/5 bg-[#19191E]/60">
          <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-neon" /> Focus on Core Engineering & DSA Foundations
          </h4>
          <p className="text-sm text-[#94a3b8] leading-relaxed mb-6 font-sans">
            My skill profile is engineered to target robust backend operations and scalable server ecosystems. I continuously train on core concepts including **Object-Oriented Programming (OOP)**, **Time/Space Complexity Tuning**, **Database Indexing**, and **System Design** constraints.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Java DSA Specialist', 'OOPs Methods', 'CCNA Certified Network Intern', 'Secure JWT Handling', 'React Architecture', 'System Optimization', 'Agile Git flow'].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 rounded bg-[#25252E] hover:bg-[#2A2A35] border border-white/5 text-xs text-accent-blue font-mono transition duration-200"
              >
                #{badge}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
