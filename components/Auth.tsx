import React, { useState } from 'react';
import { Film, ArrowRight, Lock, Mail, Github, Chrome } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate secure auth handshake
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
       <div className="w-full max-w-md animate-fade-in-up">
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary/20 to-secondary/20 border border-white/10 mb-6 backdrop-blur-md shadow-[0_0_40px_rgba(0,212,255,0.2)]">
               <Film className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-heading font-bold mb-3 tracking-tight text-white glow-text">CineWeave</h1>
            <p className="text-text-secondary text-lg font-light">The AI Video Orchestration Platform</p>
          </div>

          <div className="glass-panel p-8 rounded-[2rem] border border-white/10 relative overflow-hidden shadow-2xl">
             
             {/* Decorative Elements */}
             <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 blur-[60px] rounded-full pointer-events-none"></div>
             <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 blur-[60px] rounded-full pointer-events-none"></div>

             <div className="flex gap-2 p-1 bg-black/40 rounded-xl mb-8 relative z-10">
                <button 
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${isLogin ? 'bg-white/10 text-white shadow-lg ring-1 ring-white/10' : 'text-text-tertiary hover:text-white'}`}
                >
                  Log In
                </button>
                <button 
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${!isLogin ? 'bg-white/10 text-white shadow-lg ring-1 ring-white/10' : 'text-text-tertiary hover:text-white'}`}
                >
                  Register
                </button>
             </div>

             <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="space-y-2">
                   <label className="text-[10px] uppercase font-bold text-text-tertiary tracking-wider ml-1">Email Access</label>
                   <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                      <input 
                        type="email" 
                        required 
                        placeholder="agent@cineweave.ai"
                        className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 focus:bg-primary/5 transition-all placeholder:text-text-tertiary/50"
                      />
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] uppercase font-bold text-text-tertiary tracking-wider ml-1">Secure Key</label>
                   <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                      <input 
                        type="password" 
                        required 
                        placeholder="••••••••"
                        className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 focus:bg-primary/5 transition-all placeholder:text-text-tertiary/50"
                      />
                   </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-xl font-bold text-white shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <span className="relative flex items-center gap-2">
                      {isLogin ? 'Initialize Session' : 'Create Access ID'} <ArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </button>
             </form>

             <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
                <p className="text-center text-[10px] text-text-tertiary mb-4 uppercase tracking-widest">Or connect with</p>
                <div className="grid grid-cols-2 gap-4">
                   <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:border-white/20 active:scale-95 group">
                      <Github className="w-5 h-5 group-hover:text-white transition-colors" /> <span className="text-xs font-medium">GitHub</span>
                   </button>
                   <button className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all hover:border-white/20 active:scale-95 group">
                      <Chrome className="w-5 h-5 group-hover:text-white transition-colors" /> <span className="text-xs font-medium">Google</span>
                   </button>
                </div>
             </div>
          </div>
          
          <p className="text-center text-[10px] text-text-tertiary mt-8 opacity-50">
            By accessing CineWeave, you accept the Neural Protocol & DataCraft Usage Terms.
          </p>
       </div>
    </div>
  );
};

export default Auth;