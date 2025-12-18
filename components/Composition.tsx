import React, { useState, useEffect } from 'react';
import { Film, Download, Share2, Music, Wand2, Check, Scissors, Cpu, Zap, Activity } from 'lucide-react';

interface CompositionProps {
  onExport: () => void;
}

const Composition: React.FC<CompositionProps> = ({ onExport }) => {
  const [selectedTransition, setSelectedTransition] = useState('Cinematic Fade');
  const [selectedAudio, setSelectedAudio] = useState('Cyber Tension');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStage, setExportStage] = useState('INITIALIZING CORE');

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulation Logic
    let p = 0;
    const interval = setInterval(() => {
        // Non-linear progress simulation for realism
        const increment = Math.random() * 2 + 0.5;
        p += increment;
        
        // Update stage text based on progress
        if (p < 20) setExportStage('ALIGNING VECTOR EMBEDDINGS...');
        else if (p < 40) setExportStage('STITCHING SCENE TENSORS...');
        else if (p < 60) setExportStage('APPLYING NEURAL COLOR GRADING...');
        else if (p < 80) setExportStage('SYNTHESIZING SPATIAL AUDIO...');
        else setExportStage('FINALIZING MP4 ENCODING...');

        if (p >= 100) {
            p = 100;
            setExportProgress(100);
            setExportStage('COMPLETE');
            clearInterval(interval);
            setTimeout(onExport, 800); // Slight delay at 100% for satisfaction
        } else {
            setExportProgress(p);
        }
    }, 50);
  };

  return (
    <div className="pt-24 px-8 pb-8 min-h-screen flex items-center justify-center relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>

      <div className="max-w-7xl w-full glass-panel rounded-[2rem] overflow-hidden shadow-2xl animate-fade-in-up border border-white/10 relative z-10 flex flex-col md:flex-row h-[750px]">
        
        {/* Left: Visualization Core */}
        <div className="flex-1 bg-[#050508] relative overflow-hidden flex flex-col justify-center items-center group">
             
             {/* Grid Background */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-50"></div>
             
             {/* Main Visualizer Container */}
             <div className="relative z-10 w-[500px] h-[500px] flex items-center justify-center">
                
                {/* IDLE STATE: Holographic Core */}
                {!isExporting && (
                    <div className="relative w-full h-full flex items-center justify-center animate-blob-float">
                        <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full animate-pulse-slow"></div>
                        <div className="w-64 h-64 rounded-full border border-white/10 backdrop-blur-sm flex items-center justify-center relative shadow-[0_0_50px_rgba(0,212,255,0.1)] group-hover:scale-105 transition-transform duration-700">
                             <div className="absolute inset-0 rounded-full border border-primary/20 border-dashed animate-spin-slow opacity-50"></div>
                             <div className="absolute inset-4 rounded-full border border-secondary/20 border-dotted animate-spin-slow opacity-50" style={{ animationDirection: 'reverse', animationDuration: '15s' }}></div>
                             
                             <div className="text-center relative z-20">
                                <Wand2 className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
                                <h2 className="text-3xl font-heading font-bold text-white tracking-tight">Post-Process</h2>
                                <div className="mt-2 px-3 py-1 bg-white/5 rounded-full text-[10px] font-mono text-text-secondary border border-white/5 inline-block">
                                    READY TO RENDER
                                </div>
                             </div>
                        </div>
                    </div>
                )}

                {/* EXPORTING STATE: Reactor */}
                {isExporting && (
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Outer Shockwave */}
                        <div className="absolute inset-0 rounded-full border border-primary/20 animate-[ping_3s_infinite] opacity-20"></div>
                        
                        {/* Progress Ring */}
                        <div className="relative w-80 h-80">
                            <svg className="w-full h-full -rotate-90">
                                <defs>
                                    <linearGradient id="coreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#00d4ff" />
                                        <stop offset="100%" stopColor="#7928ca" />
                                    </linearGradient>
                                    <filter id="glow">
                                        <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                                        <feMerge>
                                            <feMergeNode in="coloredBlur"/>
                                            <feMergeNode in="SourceGraphic"/>
                                        </feMerge>
                                    </filter>
                                </defs>
                                <circle cx="160" cy="160" r="140" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                                <circle 
                                    cx="160" cy="160" r="140" 
                                    fill="transparent" 
                                    stroke="url(#coreGradient)" 
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    strokeDasharray="879.6"
                                    strokeDashoffset={879.6 - (exportProgress / 100) * 879.6}
                                    filter="url(#glow)"
                                    className="transition-all duration-100 ease-linear"
                                />
                            </svg>
                            
                            {/* Inner Data */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-6xl font-heading font-black text-white tracking-tighter tabular-nums drop-shadow-2xl">
                                    {Math.round(exportProgress)}%
                                </span>
                                <span className="text-xs font-mono text-primary mt-2 tracking-[0.3em] uppercase animate-pulse">Processing</span>
                            </div>
                        </div>

                        {/* Status Message */}
                        <div className="absolute bottom-10 left-0 right-0 text-center">
                             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
                                <Activity className="w-3 h-3 text-primary animate-pulse" />
                                <span className="text-[10px] font-mono text-white/80">{exportStage}</span>
                             </div>
                        </div>
                    </div>
                )}
             </div>

             {/* Bottom Timeline Decor */}
             <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-black to-transparent flex items-end px-10 pb-8 gap-1">
                 {[...Array(20)].map((_, i) => (
                     <div key={i} className={`flex-1 rounded-t-sm transition-all duration-300 ${i < (exportProgress / 5) ? 'bg-primary h-8 shadow-[0_0_10px_rgba(0,212,255,0.5)]' : 'bg-white/5 h-2'}`}></div>
                 ))}
             </div>
        </div>

        {/* Right: Controls Panel */}
        <div className="w-full md:w-[400px] bg-surface/80 backdrop-blur-xl border-l border-white/10 p-8 flex flex-col gap-8 relative z-20">
            
            <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <Scissors className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-lg text-white">Composer</h3>
                    <p className="text-xs text-text-secondary">Final Assembly</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold text-text-tertiary tracking-widest font-mono">Transition FX</label>
                    <div className="grid gap-2">
                        {['Cinematic Fade', 'Glitch Wipe', 'Cross Zoom', 'Hard Cut'].map((t) => (
                        <button 
                            key={t} 
                            onClick={() => setSelectedTransition(t)}
                            disabled={isExporting}
                            className={`w-full text-left p-4 rounded-xl text-sm transition-all duration-300 flex justify-between items-center group active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                            ${selectedTransition === t 
                                ? 'bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/50 text-white shadow-[0_0_20px_rgba(121,40,202,0.15)]' 
                                : 'bg-black/20 hover:bg-white/5 border border-white/5 text-text-secondary'}`}
                        >
                            <span className="font-medium">{t}</span>
                            {selectedTransition === t && <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(121,40,202,0.8)]"></div>}
                        </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold text-text-tertiary tracking-widest font-mono">Audio Track</label>
                    <div 
                        onClick={() => !isExporting && setSelectedAudio(selectedAudio === 'Cyber Tension' ? 'None' : 'Cyber Tension')}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:shadow-lg active:scale-95 ${isExporting ? 'opacity-50 cursor-not-allowed' : ''} ${selectedAudio === 'Cyber Tension' ? 'border-primary/50 bg-gradient-to-r from-primary/10 to-transparent' : 'border-white/5 bg-black/20'}`}
                    >
                        <div className="p-2.5 bg-black/40 rounded-lg border border-white/5">
                            <Music className={`w-5 h-5 ${selectedAudio === 'Cyber Tension' ? 'text-primary' : 'text-text-secondary'}`} />
                        </div>
                        <div className="flex-1">
                            <div className={`text-sm font-bold ${selectedAudio === 'Cyber Tension' ? 'text-white' : 'text-text-secondary'}`}>Cyber Tension</div>
                            <div className="text-[10px] text-text-tertiary font-mono mt-0.5">AI GENERATED • 120 BPM</div>
                        </div>
                        {selectedAudio === 'Cyber Tension' && <div className="flex gap-0.5 items-end h-4">
                            {[1,2,3,4].map(i => <div key={i} className="w-1 bg-primary animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i*0.1}s` }}></div>)}
                        </div>}
                    </div>
                </div>
            </div>

            <div className="mt-auto">
                <button 
                    onClick={handleExport}
                    disabled={isExporting}
                    className={`w-full py-5 font-bold rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group
                    ${isExporting ? 'bg-surface border border-white/10 text-text-tertiary cursor-not-allowed' : 'bg-white text-black hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]'}`}
                >
                    {isExporting ? (
                        <>
                            <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></span>
                            <span className="font-mono text-xs tracking-wider">RENDERING...</span>
                        </>
                    ) : (
                        <>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-white/40 to-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                            <Download className="w-5 h-5 relative z-10" /> 
                            <span className="relative z-10">Export Final Render</span>
                        </>
                    )}
                </button>
            </div>

        </div>

      </div>
    </div>
  );
};

export default Composition;