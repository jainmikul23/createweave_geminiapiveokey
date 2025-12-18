import React, { useEffect, useRef } from 'react';
import { Database, Activity, CheckCircle, Clock, Play, FileJson, Sparkles, ArrowRight, Zap, Layers, Cpu, AlertCircle, RefreshCw, SkipForward, Terminal } from 'lucide-react';
import { StoryState, Scene, SceneStatus } from '../types';

interface DashboardProps {
  storyState: StoryState;
  onViewMongo: () => void;
  onRetryScene: (id: number) => void;
  onSkipScene: (id: number) => void;
}

// Sub-component: Flow Card
const FlowCard: React.FC<{ 
    scene: Scene; 
    index: number; 
    total: number;
    onRetry: (id: number) => void;
    onSkip: (id: number) => void;
}> = ({ scene, index, total, onRetry, onSkip }) => {
  
  const isGenerating = scene.status === SceneStatus.GENERATING;
  const isCompleted = scene.status === SceneStatus.COMPLETED;
  const isFailed = scene.status === SceneStatus.FAILED;

  return (
    <div className="relative flex-none w-[320px] flex flex-col group perspective-1000">
      
      {/* Animated Connector Line */}
      {index < total - 1 && (
        <div className="absolute top-1/2 -right-8 w-16 h-[2px] z-0 flex items-center justify-center overflow-hidden">
            <div className={`w-full h-full bg-white/5 ${isCompleted ? 'bg-gradient-to-r from-primary/50 to-white/10' : ''}`}></div>
            {isCompleted && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent w-1/2 animate-[shimmer_1s_infinite] opacity-70"></div>
            )}
            <ArrowRight className={`w-4 h-4 absolute text-text-tertiary transition-all duration-500 ${isCompleted ? 'text-primary translate-x-3 opacity-100' : 'opacity-20'}`} />
        </div>
      )}

      {/* Main Card Container with 3D Hover Effect */}
      <div className={`
        relative z-10 backdrop-blur-xl rounded-3xl border p-5 transition-all duration-500 ease-out transform-gpu
        hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)]
        ${isCompleted ? 'bg-[#12121a]/80 border-success/20 shadow-[0_0_30px_rgba(0,255,157,0.05)]' : ''}
        ${isGenerating ? 'bg-[#12121a]/90 border-primary/50 ring-1 ring-primary/20 shadow-[0_0_50px_rgba(0,212,255,0.15)]' : ''}
        ${isFailed ? 'bg-[#12121a]/80 border-error/30 shadow-[0_0_30px_rgba(255,51,102,0.1)]' : ''}
        ${!isCompleted && !isGenerating && !isFailed ? 'bg-white/5 border-white/5 opacity-60 grayscale' : ''}
      `}>
        
        {/* Glow Background for Generating State */}
        {isGenerating && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50 animate-pulse rounded-3xl pointer-events-none"></div>
        )}

        {/* Header */}
        <div className="flex justify-between items-center mb-4 relative z-20">
           <div className="flex items-center gap-2">
               <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-mono font-bold border border-white/10">
                   {index + 1}
               </span>
               <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${isFailed ? 'text-error' : 'text-text-secondary'}`}>
                 {index === 0 ? 'SETUP' : index === 1 ? 'ACTION' : 'CLIMAX'}
               </span>
           </div>
           {isGenerating && <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold text-primary animate-pulse"><Zap className="w-3 h-3" /> BUSY</div>}
           {isCompleted && <div className="text-success"><CheckCircle className="w-4 h-4" /></div>}
           {isFailed && <div className="text-error animate-pulse"><AlertCircle className="w-4 h-4" /></div>}
        </div>

        {/* Visual Content Area */}
        <div className={`aspect-video w-full bg-black/50 rounded-2xl overflow-hidden mb-4 relative group shadow-inner border border-white/5 transition-all duration-300 ${isGenerating ? 'border-primary/30' : ''}`}>
           
           {/* Completed State: Image */}
           {isCompleted && scene.thumbnailUrl ? (
             <div className="relative w-full h-full">
               <img src={scene.thumbnailUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Segment" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
               <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[9px] font-mono border border-white/10 text-white flex items-center gap-1">
                 <Play className="w-2 h-2 fill-white" /> PREVIEW
               </div>
             </div>
           ) : isGenerating ? (
             /* Generating State: Dynamic Loader */
             <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                
                {/* SVG Progress Circle */}
                <div className="relative w-20 h-20 mb-3">
                   <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]">
                       <circle cx="40" cy="40" r="36" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                       <circle 
                         cx="40" cy="40" r="36" fill="transparent" stroke="#00d4ff" strokeWidth="3" 
                         strokeDasharray="226.19" strokeDashoffset={226.19 - (scene.progress / 100) * 226.19}
                         strokeLinecap="round" className="transition-all duration-200 ease-linear"
                       />
                   </svg>
                   <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white tabular-nums">
                      {Math.round(scene.progress)}%
                   </div>
                </div>
                <div className="text-[10px] text-primary/80 font-mono tracking-widest animate-pulse">RENDERING TENSOR</div>
             </div>
           ) : isFailed ? (
             /* Failed State */
             <div className="w-full h-full flex flex-col items-center justify-center bg-error/5 relative p-4 text-center">
                <div className="text-error font-bold text-xs mb-2">GENERATION FAILED</div>
                <div className="flex gap-2 w-full mt-2">
                    <button onClick={() => onRetry(scene.id)} className="flex-1 py-1.5 bg-white/10 hover:bg-white/20 rounded text-[9px] font-bold text-white transition-colors">RETRY</button>
                    <button onClick={() => onSkip(scene.id)} className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 rounded text-[9px] font-bold text-text-secondary transition-colors">SKIP</button>
                </div>
             </div>
           ) : (
             /* Idle State */
             <div className="w-full h-full flex flex-col items-center justify-center text-text-tertiary gap-2">
               <Layers className="w-8 h-8 opacity-20" />
               <span className="text-[10px] font-mono tracking-widest opacity-40">WAITING FOR CONTEXT</span>
             </div>
           )}
        </div>

        {/* Description */}
        <div className="text-[11px] text-text-secondary h-12 overflow-hidden leading-relaxed font-medium relative z-20">
          <span className="opacity-80 line-clamp-2">{scene.description}</span>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ storyState, onViewMongo, onRetryScene, onSkipScene }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Calculate Overall Progress
  const totalProgress = storyState.scenes.reduce((acc, scene) => acc + scene.progress, 0) / storyState.scenes.length;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [storyState.logs]);

  return (
    <div className="pt-24 px-6 lg:px-10 pb-8 h-screen flex flex-col gap-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-background to-background">
      
      {/* TOP HEADER */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-8 animate-fade-in-down border-l-4 border-l-primary relative overflow-hidden shrink-0 shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center gap-6 relative z-10">
          {/* Main Progress Indicator */}
          <div className="relative w-20 h-20">
             <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-50 animate-pulse"></div>
             <svg className="w-full h-full -rotate-90 drop-shadow-xl transform transition-transform hover:scale-105 duration-500">
               <circle cx="40" cy="40" r="36" fill="#000000" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
               <circle 
                 cx="40" cy="40" r="36" fill="transparent" stroke="url(#headerGradient)" strokeWidth="6" 
                 strokeDasharray="226.19" strokeDashoffset={226.19 - (totalProgress / 100) * 226.19}
                 strokeLinecap="round" className="transition-all duration-300 ease-linear"
               />
               <defs>
                  <linearGradient id="headerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="100%" stopColor="#7928ca" />
                  </linearGradient>
               </defs>
             </svg>
             <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">
                {Math.round(totalProgress)}%
             </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-heading font-bold text-white mb-1 tracking-tight">Orchestration Active</h2>
            <div className="flex items-center gap-3 text-xs text-text-secondary font-mono">
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-primary font-bold shadow-sm">
                 <Cpu className="w-3 h-3" /> GEMINI VEO 3.1
              </span>
              <span className="w-1 h-1 bg-white/20 rounded-full"></span>
              <span className="text-green-400 font-bold tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> LIVE
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 relative z-10">
           <div className="bg-black/40 rounded-2xl p-4 border border-white/10 backdrop-blur-md min-w-[140px] text-center">
              <div className="text-[9px] text-text-tertiary uppercase mb-1 font-bold tracking-wider">Elapsed Time</div>
              <div className="font-mono text-xl text-white font-medium tracking-wider">00:04.23</div>
           </div>
           <div className="bg-black/40 rounded-2xl p-4 border border-white/10 backdrop-blur-md min-w-[140px] text-center">
              <div className="text-[9px] text-text-tertiary uppercase mb-1 font-bold tracking-wider">Active Threads</div>
              <div className="font-mono text-xl text-primary font-medium tracking-wider">3</div>
           </div>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* LEFT COLUMN: DataCraft View */}
        <div className="lg:w-[25%] flex flex-col animate-fade-in-left min-h-0">
          <div className="glass-panel p-6 rounded-3xl flex-1 relative overflow-hidden flex flex-col border border-white/5 hover:border-white/10 transition-colors shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/10 rounded-xl border border-green-500/20 shadow-[0_0_20px_rgba(0,255,157,0.1)]">
                <Database className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-white">DataCraft Engine</h3>
                <div className="text-[10px] text-text-tertiary font-mono tracking-wide">VECTOR STORE: KNOWLEDGE</div>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {/* Dynamic Embedding List */}
              <div className="space-y-2 mt-2">
                 {storyState.scenes.map((s, i) => (
                   <div key={i} className={`p-3 rounded-xl border text-[10px] font-mono transition-all duration-300 flex justify-between items-center group
                     ${s.status === SceneStatus.COMPLETED ? 'bg-green-500/5 border-green-500/20 text-green-400' : 'bg-white/5 border-white/5 text-text-tertiary'}`}>
                      <div className="flex items-center gap-2">
                         <div className={`w-1.5 h-1.5 rounded-full ${s.status === SceneStatus.COMPLETED ? 'bg-green-400 shadow-[0_0_8px_rgba(0,255,157,0.8)]' : 'bg-white/10'}`}></div>
                         <span>Vector_Emb_{i+102}</span>
                      </div>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[8px] border border-white/10 px-1 rounded">JSON</span>
                   </div>
                 ))}
                 {/* Fillers for visual density */}
                 {[1,2,3].map((_, i) => (
                    <div key={`fill-${i}`} className="p-3 rounded-xl border border-white/5 bg-transparent text-[10px] font-mono text-text-tertiary opacity-30 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                           <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>
                           <span>Vector_Emb_{200+i}</span>
                        </div>
                    </div>
                 ))}
              </div>
            </div>

            <button onClick={onViewMongo} className="mt-4 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs flex items-center justify-center gap-2 transition-all hover:text-white font-medium group">
              <FileJson className="w-4 h-4 text-text-tertiary group-hover:text-primary transition-colors" /> View Live Document
            </button>
          </div>
        </div>

        {/* CENTER COLUMN: Storyline Flow */}
        <div className="lg:w-[50%] flex flex-col animate-fade-in-up delay-100 min-h-0">
          <div className="glass-panel rounded-3xl p-1 flex-1 flex flex-col relative overflow-hidden bg-gradient-to-b from-white/5 to-transparent border border-white/10 shadow-2xl">
             
             <div className="p-6 text-center border-b border-white/5 bg-black/20 backdrop-blur-md z-20">
               <h2 className="text-lg font-heading font-bold mb-1 text-white tracking-wide">Narrative Flow</h2>
               <p className="text-[10px] text-text-secondary uppercase tracking-widest font-mono opacity-70">Continuous Context Chaining</p>
             </div>

             {/* The Flow Visualization */}
             <div className="flex-1 flex flex-col justify-center px-4 overflow-hidden relative">
               {/* Background Grid */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none"></div>

               <div className="flex gap-4 justify-start lg:justify-center items-center overflow-x-auto custom-scrollbar pb-6 pt-4 px-4 snap-x relative z-10">
                 {storyState.scenes.map((scene, idx) => (
                   <FlowCard 
                     key={scene.id} 
                     scene={scene} 
                     index={idx} 
                     total={storyState.scenes.length} 
                     onRetry={onRetryScene}
                     onSkip={onSkipScene}
                   />
                 ))}
               </div>
             </div>

             {/* Status Footer */}
             <div className="h-10 bg-black/40 backdrop-blur border-t border-white/5 flex items-center justify-between px-6 text-[10px] font-mono text-text-tertiary">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                   <span>PIPELINE_ACTIVE</span>
                </div>
                <div>ID: {storyState.id}</div>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Terminal Logs */}
        <div className="lg:w-[25%] flex flex-col animate-fade-in-right min-h-0">
          <div className="glass-panel rounded-3xl p-6 flex flex-col h-full bg-[#08080c] border border-white/10 shadow-xl">
            <h3 className="flex items-center gap-2 font-mono font-bold text-xs mb-4 uppercase text-text-secondary tracking-wider border-b border-white/5 pb-3">
              <Terminal className="w-4 h-4 text-primary" /> System Terminal
            </h3>
            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar font-mono">
              {storyState.logs.map((log) => (
                <div key={log.id} className="text-[10px] break-words leading-relaxed animate-slide-in-right group hover:bg-white/5 p-1.5 rounded transition-colors">
                  <span className="text-text-tertiary text-[9px] mr-2 opacity-50">[{log.timestamp}]</span>
                  <span className={`${log.type === 'error' ? 'text-error' : log.type === 'success' ? 'text-success' : log.type === 'warning' ? 'text-warning' : 'text-text-secondary'}`}>
                    {log.message}
                  </span>
                </div>
              ))}
              <div className="h-4"></div>
            </div>
            {/* Blinking Cursor */}
            <div className="mt-2 flex items-center gap-2 text-[10px] font-mono text-primary opacity-50">
               <span className="animate-pulse">_</span> waiting for signal
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;