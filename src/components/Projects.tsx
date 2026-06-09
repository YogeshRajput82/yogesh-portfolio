import { useState } from 'react';
import { Github, ExternalLink, Play, CheckCircle2, ChevronRight, Sparkles, Send, BrainCircuit, ShieldAlert, Cpu } from 'lucide-react';
import { projectsData } from '../data';

export default function Projects() {
  const [activeSimulation, setActiveSimulation] = useState<boolean>(false);
  const [cvText, setCvText] = useState<string>('');
  const [simResults, setSimResults] = useState<any | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Simulated CV prompts for quick clicking in our prototype simulation
  const dummyCvs = [
    {
      role: "Frontend Engineer Dev",
      text: "Yash Sharma - Experienced React, responsive styling, some Node.js, looking for frontend placements."
    },
    {
      role: "Java Fullstack Dev",
      text: "Amrita Patel - Strong Java developer, OOPs concepts, Spring Boot basics, REST endpoints, SQL queries."
    }
  ];

  const handleSimulate = (text: string) => {
    setIsSimulating(true);
    setCvText(text);
    setTimeout(() => {
      // Custom mocked results showing the extreme capabilities of Interview-AI
      if (text.toLowerCase().includes('frontend') || text.toLowerCase().includes('react')) {
        setSimResults({
          matchRate: 85,
          detectedGap: ["Lacks GraphQL expertise", "No serverless cloud exposure details "],
          recommendedQuestions: [
            "Explain the difference between useMemo and useCallback with practical scenarios.",
            "How does Virtual DOM diffing algorithm function in React 18?",
            "Detail modern state managers vs. native React Context."
          ],
          aiCritique: "The candidate exhibits great mastery in markup and core React interfaces. To secure high-grade placements, we advise augmenting background REST concepts and server configurations."
        });
      } else {
        setSimResults({
          matchRate: 78,
          detectedGap: ["No multi-threaded safety configurations specified", "No Docker container experience mentioned"],
          recommendedQuestions: [
            "Describe ConcurrentHashMap internals and when to utilize standard locks.",
            "Explain Spring Boot's dispatcher servlet and standard beans lifecycle.",
            "How would you optimize a slow-running SQL sub-query?"
          ],
          aiCritique: "Outstanding knowledge of fundamental Data Structures and Core Java. Broadening skills in cloud deployments and microservice communications will solidify fullstack placements."
        });
      }
      setIsSimulating(false);
    }, 1200);
  };

  return (
    <section id="projects" className="py-24 bg-[#0A0A0C] relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-1/4 right-[10%] w-[350px] h-[350px] rounded-full bg-accent-blue/5 blur-[100px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 left-[10%] w-[350px] h-[350px] rounded-full bg-accent-neon/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div id="projects-section-header" className="mb-16">
          <div className="flex items-center space-x-2 mb-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-[#94A3B8]">
            <span className="text-accent-neon">03 //</span>
            <span>Project Index</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Selected Work <span className="text-accent-blue font-mono">.bin</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-blue to-accent-neon mt-4 rounded-full" />
        </div>

        {/* Projects Layout Grid */}
        <div 
          id="projects-cards-container"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {projectsData.map((project, index) => {
            const isFeatured = project.id === 'interview-ai';
            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className={`glass-panel-glow rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full ${
                  isFeatured 
                    ? 'lg:col-span-12 border-accent-blue/30 bg-[#16161C]/80 shadow-[0_0_40px_rgba(0,209,255,0.08)]' 
                    : 'lg:col-span-6 bg-[#16161C]/50 border-white/5'
                }`}
              >
                <div>
                  {/* Featured Flag */}
                  {isFeatured && (
                    <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] font-mono uppercase tracking-widest mb-4">
                      <Sparkles className="w-3 h-3 text-accent-blue animate-spin" />
                      <span>Flagship Fullstack App</span>
                    </div>
                  )}

                  {/* Title & Category info */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className={`font-extrabold text-white tracking-tight ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                        {project.title}
                      </h3>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mt-1">
                        Category: {project.category}
                      </span>
                    </div>
                    
                    {/* Action Links */}
                    <div className="flex items-center space-x-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
                        id={`${project.id}-github-link`}
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Project Description */}
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Bullets Highlight */}
                  <div className="space-y-3 mb-6" id={`${project.id}-highlights`}>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold">Key Deliverables</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                          <CheckCircle2 className="w-4 h-4 text-accent-neon mr-2.5 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Section: Tech & Special Simulator trigger */}
                <div className="pt-6 border-t border-white/5 mt-6">
                  {/* Tag Grid */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded bg-[#25252E] text-accent-blue border border-white/5 hover:border-accent-blue/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Special live simulation buttons */}
                  {isFeatured && (
                    <button
                      id="launch-interview-ai-demo"
                      onClick={() => setActiveSimulation(true)}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-accent-blue to-accent-neon hover:opacity-95 transition-all duration-300 cursor-pointer shadow-lg shadow-black/40"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Launch Interactive App Demo Sandbox</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Sandbox Modal Simulator for Interview-AI */}
        {activeSimulation && (
          <div 
            id="interview-ai-sandbox-modal"
            className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <div className="relative bg-[#121217] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-black/90 animate-in fade-in zoom-in-95 duration-200">
              {/* Header */}
              <div className="p-6 border-b border-white/5 bg-[#19191E] flex justify-between items-center">
                <div className="flex items-center space-x-2.5">
                  <BrainCircuit className="w-6 h-6 text-accent-neon animate-pulse" />
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">Interview-AI Engine Sandbox</h3>
                    <p className="text-[10px] text-gray-400 font-mono">Simulating Yogesh's Full Stack Application Architecture</p>
                  </div>
                </div>
                <button
                  id="close-sandbox-btn"
                  onClick={() => {
                    setActiveSimulation(false);
                    setSimResults(null);
                    setCvText('');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                >
                  [ESC CLOSE]
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6 bg-[#121217]">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#94a3b8] font-bold mb-2">
                    Step 1: Provide Demo Resume Keywords (Or Click A Preset Profile)
                  </label>
                  
                  {/* Preset Buttons */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {dummyCvs.map((preset, idx) => (
                      <button
                        key={idx}
                        id={`sandbox-preset-${idx}`}
                        onClick={() => handleSimulate(preset.text)}
                        className="px-3 py-1.5 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-accent-blue hover:bg-accent-blue/20 text-xs transition duration-200 cursor-pointer"
                      >
                        ⚡ Preset: {preset.role}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <textarea
                      id="sandbox-resume-input"
                      rows={3}
                      value={cvText}
                      onChange={(e) => setCvText(e.target.value)}
                      placeholder="Paste brief CV content, skills, or target field to test analysis..."
                      className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-blue font-mono tracking-tight"
                    />
                  </div>

                  {/* Submission triggers */}
                  <button
                    id="trigger-sandbox-evaluation"
                    disabled={!cvText.trim() || isSimulating}
                    onClick={() => handleSimulate(cvText)}
                    className="mt-3 w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-[#00FF9C] hover:text-black hover:font-extrabold disabled:opacity-40 disabled:cursor-not-allowed transition duration-200 flex items-center justify-center gap-2 cursor-pointer text-slate-200"
                  >
                    {isSimulating ? (
                      <>
                        <Cpu className="w-4 h-4 animate-spin text-accent-neon" />
                        <span>Evaluating Resume Vectors...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-accent-blue" />
                        <span>Evaluate CV Content via Gemini Model</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Simulated Results Section */}
                {simResults && (
                  <div className="space-y-4 border-t border-white/5 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-[#94a3b8] font-mono font-bold">Analysis Results</span>
                      <div className="flex items-center space-x-1 bg-accent-neon/10 px-2 py-0.5 rounded border border-accent-neon/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-neon animate-pulse" />
                        <span className="text-[10px] font-mono text-accent-neon uppercase tracking-widest font-bold">Mock Score: {simResults.matchRate}% Match</span>
                      </div>
                    </div>

                    {/* Critique statement */}
                    <div className="bg-[#0A0A0C] rounded-xl p-4 border border-white/5 text-xs text-slate-350 leading-relaxed font-sans">
                      <strong className="text-accent-neon block mb-1">Gemini Model Critique Summary:</strong>
                      {simResults.aiCritique}
                    </div>

                    {/* Detected Gap Bullet Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Detected gaps */}
                      <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-rose-400 font-bold block mb-2 flex items-center gap-1">
                          <ShieldAlert className="w-3.5 h-3.5" /> Flagged Skill Gaps
                        </span>
                        <ul className="space-y-1.5">
                          {simResults.detectedGap.map((gap: string, gIdx: number) => (
                            <li key={gIdx} className="text-[11px] text-rose-300 flex items-center gap-1">
                              <ChevronRight className="w-3 h-3 text-rose-400 shrink-0" />
                              <span>{gap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Customized questions */}
                      <div className="bg-accent-blue/10 border border-accent-blue/20 rounded-xl p-4">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-accent-blue font-bold block mb-2 flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5" /> Simulated Questions
                        </span>
                        <ul className="space-y-1.5">
                          {simResults.recommendedQuestions.map((q: string, qIdx: number) => (
                            <li key={qIdx} className="text-[11px] text-accent-blue flex items-start gap-1 font-sans">
                              <ChevronRight className="w-3 h-3 text-accent-blue shrink-0 mt-0.5" />
                              <span>{q}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
