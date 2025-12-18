import React from 'react';
import { Film, User, Settings, Grid, Activity } from 'lucide-react';

interface HeaderProps {
  onOpenSettings: () => void;
  onOpenMongo: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings, onOpenMongo }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 glass z-50 flex items-center justify-between px-6 transition-all duration-300 hover:bg-surface/80">
      <div className="flex items-center gap-3 group cursor-pointer select-none">
        <div className="relative transform group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">
          <div className="absolute inset-0 bg-primary blur-2xl opacity-20 group-hover:opacity-80 transition-opacity animate-pulse duration-1000"></div>
          <Film className="w-8 h-8 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(0,212,255,0.6)] fill-primary/10" />
        </div>
        <div className="flex flex-col relative overflow-hidden">
          <h1 className="font-heading font-black text-2xl tracking-tighter text-white group-hover:tracking-normal transition-all duration-500 leading-none relative z-10">
            CINE<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-pulse">WEAVE</span>
          </h1>
          {/* Glitch Effect on Hover */}
          <h1 className="font-heading font-black text-2xl tracking-tighter text-red-500 absolute top-0 left-0 opacity-0 group-hover:opacity-40 group-hover:translate-x-[2px] transition-all duration-100 mix-blend-screen pointer-events-none">
             CINEWEAVE
          </h1>
          <h1 className="font-heading font-black text-2xl tracking-tighter text-blue-500 absolute top-0 left-0 opacity-0 group-hover:opacity-40 group-hover:-translate-x-[2px] transition-all duration-100 mix-blend-screen pointer-events-none">
             CINEWEAVE
          </h1>

          <p className="text-[8px] text-text-secondary uppercase tracking-[0.3em] hidden sm:block opacity-50 group-hover:opacity-100 transition-opacity font-mono mt-0.5">
            AI Video Orchestrator
          </p>
        </div>
      </div>

      <nav className="flex items-center gap-4">
        <button 
          onClick={onOpenMongo}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/50 border border-white/5 hover:bg-surface hover:border-green-500/50 text-xs text-text-secondary hover:text-green-400 transition-all hover:shadow-[0_0_20px_rgba(0,255,157,0.2)] active:scale-95 group/mongo"
        >
          <Grid className="w-3 h-3 text-green-400 group-hover/mongo:rotate-90 transition-transform" />
          <span className="hidden md:inline font-mono">Data View</span>
        </button>
        
        <div className="h-6 w-px bg-white/10 mx-2"></div>
        
        <button 
          className="p-2 rounded-lg hover:bg-white/10 hover:border-white/20 border border-transparent text-text-secondary hover:text-white transition-all hover:scale-110 active:scale-90"
          title="Gallery"
        >
          <Grid className="w-5 h-5" />
        </button>
        <button 
          onClick={onOpenSettings}
          className="p-2 rounded-lg hover:bg-white/10 hover:border-white/20 border border-transparent text-text-secondary hover:text-white transition-all hover:scale-110 active:scale-90 group"
          title="Settings"
        >
          <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px] hover:shadow-[0_0_20px_rgba(121,40,202,0.6)] transition-shadow cursor-pointer active:scale-95">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center hover:bg-surface/80 transition-colors">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;