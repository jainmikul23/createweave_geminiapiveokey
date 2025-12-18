import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Zap, Sparkles, Timer, Wand2, Terminal } from 'lucide-react';
import { StoryConfig } from '../types';
import { DEFAULT_CONFIG, QUICK_EXAMPLES, VISUAL_STYLES, TONES } from '../constants';

interface StoryInputProps {
  onGenerate: (config: StoryConfig) => void;
}

const StoryInput: React.FC<StoryInputProps> = ({ onGenerate }) => {
  const [config, setConfig] = useState<StoryConfig>(DEFAULT_CONFIG);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isHoveringGenerate, setIsHoveringGenerate] = useState(false);

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= 300) {
      setConfig({ ...config, prompt: e.target.value });
    }
  };

  const handleGenerate = () => {
    if (config.prompt.trim().length > 0) {
      onGenerate(config);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4 relative">
      
      {/* Dynamic Background Elements for this view */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow delay-1000 pointer-events-none"></div>

      <div className="w-full max-w-5xl animate-fade-in-up relative z-10">
        
        {/* Hero Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-xl shadow-[0_0_30px_rgba(0,212,255,0.15)] hover:bg-white/10 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[11px] font-mono text-primary font-bold tracking-widest uppercase">Gemini Veo 3.1 • Neural Engine Ready</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-heading font-black mb-6 tracking-tight text-white glow-text relative inline-block">
            Cine<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-xy bg-[length:200%_auto]">Weave</span>
          </h1>
          
          <p className="text-text-secondary max-w-xl mx-auto text-xl font-light leading-relaxed">
            Orchestrate cinematic video generation with continuous context flow.
          </p>
        </div>

        {/* Input Card */}
        <div className="group relative">
          {/* Moving Gradient Border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-[2.1rem] blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-gradient-xy"></div>
          
          <div className="glass-panel rounded-[2rem] p-1.5 relative overflow-hidden shadow-2xl">
            <div className="bg-[#0a0a0f]/95 rounded-[1.8rem] p-8 md:p-10 relative z-10 backdrop-blur-2xl">
              
              <div className="flex items-center gap-3 mb-4 text-xs font-mono text-text-tertiary">
                 <Terminal className="w-4 h-4 text-primary" />
                 <span>INPUT_STREAM_BUFFER</span>
              </div>

              <div className="relative mb-8">
                <textarea
                  value={config.prompt}
                  onChange={handlePromptChange}
                  placeholder="Describe your vision... (e.g., 'A cyberpunk detective walks through neon rain, transitioning to a high-speed hovercar chase')"
                  className="w-full h-32 bg-transparent text-2xl md:text-3xl text-white placeholder-white/20 focus:outline-none resize-none font-heading font-medium leading-tight tracking-tight selection:bg-primary/30"
                />
                <div className={`absolute bottom-0 right-0 text-xs font-mono transition-colors duration-300 px-2 py-1 rounded bg-black/40 border border-white/5 ${config.prompt.length > 250 ? 'text-warning' : 'text-text-tertiary'}`}>
                  {config.prompt.length} / 300
                </div>
              </div>

              {/* Quick Chips */}
              <div className="flex flex-wrap gap-3 mb-10">
                {QUICK_EXAMPLES.map((ex, idx) => (
                   <button 
                      key={idx}
                      onClick={() => setConfig({...config, prompt: ex.prompt})}
                      className="group/chip relative px-4 py-2 rounded-xl bg-white/5 border border-white/5 hover:border-primary/40 hover:bg-primary/5 text-xs text-text-secondary hover:text-white transition-all active:scale-95 duration-300 overflow-hidden"
                   >
                     <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover/chip:opacity-100 transition-opacity"></div>
                     <span className="relative z-10 flex items-center gap-2">
                       <Sparkles className="w-3 h-3 text-primary opacity-50 group-hover/chip:opacity-100" />
                       {ex.label}
                     </span>
                   </button>
                 ))}
              </div>

              {/* Advanced Panel */}
              <div className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${showAdvanced ? 'max-h-[600px] opacity-100 mb-8' : 'max-h-0 opacity-0'}`}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
                  
                  {/* Visual Style */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider flex items-center gap-2">
                        <Wand2 className="w-3 h-3" /> Visual Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {VISUAL_STYLES.slice(0, 4).map(style => (
                        <button 
                          key={style}
                          onClick={() => setConfig({...config, visualStyle: style})}
                          className={`text-xs p-3 rounded-lg border transition-all active:scale-95 duration-200 text-left relative overflow-hidden group/btn ${config.visualStyle === style ? 'bg-primary/20 border-primary text-primary font-bold shadow-[0_0_15px_rgba(0,212,255,0.2)]' : 'bg-black/20 border-white/10 text-text-secondary hover:bg-white/10'}`}
                        >
                          <span className="relative z-10">{style}</span>
                          {config.visualStyle === style && <div className="absolute inset-0 bg-primary/10 animate-pulse"></div>}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tone */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider">Tone</label>
                    <div className="grid grid-cols-2 gap-2">
                      {TONES.slice(0, 4).map(tone => (
                        <button 
                          key={tone}
                          onClick={() => setConfig({...config, tone: tone})}
                          className={`text-xs p-3 rounded-lg border transition-all active:scale-95 duration-200 text-left ${config.tone === tone ? 'bg-secondary/20 border-secondary text-secondary font-bold shadow-[0_0_15px_rgba(121,40,202,0.2)]' : 'bg-black/20 border-white/10 text-text-secondary hover:bg-white/10'}`}
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider flex items-center gap-2">
                        <Timer className="w-3 h-3" /> Duration
                    </label>
                    <div className="flex gap-2 h-full items-start">
                      {[10, 20, 30].map((seconds) => (
                          <button
                              key={seconds}
                              onClick={() => setConfig({...config, duration: seconds})}
                              className={`flex-1 py-3 rounded-lg border transition-all duration-300 font-mono font-bold text-sm relative overflow-hidden group/btn
                              ${config.duration === seconds 
                                  ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105 z-10' 
                                  : 'bg-black/40 border-white/10 text-text-tertiary hover:border-white/30 hover:text-white'}`}
                          >
                              {seconds}s
                              {config.duration === seconds && (
                                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
                              )}
                          </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>

              {/* Action Bar */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <button 
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-white transition-colors group px-4 py-2 hover:bg-white/5 rounded-full border border-transparent hover:border-white/10"
                >
                  {showAdvanced ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 group-hover:text-primary transition-colors" />}
                  {showAdvanced ? 'Collapse Config' : 'Advanced Config'}
                </button>

                <button
                  onClick={handleGenerate}
                  disabled={config.prompt.length === 0}
                  onMouseEnter={() => setIsHoveringGenerate(true)}
                  onMouseLeave={() => setIsHoveringGenerate(false)}
                  className={`
                    relative px-16 py-5 rounded-2xl font-bold font-heading text-lg tracking-wide transition-all duration-500 w-full md:w-auto overflow-hidden group
                    ${config.prompt.length > 0 
                        ? 'bg-white text-black shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 hover:shadow-[0_0_60px_rgba(0,212,255,0.5)]' 
                        : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'}
                  `}
                >
                  {/* Button Inner Gradient & Shimmer */}
                  {config.prompt.length > 0 && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary via-white to-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                      </>
                  )}
                  
                  <div className="relative flex items-center justify-center gap-3">
                    <Zap className={`w-5 h-5 ${config.prompt.length > 0 ? 'fill-black' : ''} ${isHoveringGenerate ? 'animate-bounce' : ''}`} />
                    <span>Generate Flow</span>
                    <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isHoveringGenerate ? 'translate-x-2' : ''}`} />
                  </div>
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StoryInput;