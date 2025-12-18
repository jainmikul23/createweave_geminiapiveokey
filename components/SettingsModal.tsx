import React, { useState } from 'react';
import { X, CreditCard, Shield, User, Bell, LogOut, ChevronRight, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onLogout, user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState('profile');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-3xl bg-[#12121a] border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-fade-in-up flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-gradient-to-r from-primary/5 to-transparent">
           <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_15px_rgba(0,212,255,0.1)]">
                 <User className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-heading font-bold text-white tracking-wide">System Settings</h2>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex flex-1 overflow-hidden">
           {/* Sidebar */}
           <div className="w-64 border-r border-white/5 bg-black/20 p-4 space-y-2">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 transition-all duration-300 ${activeTab === 'profile' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
              >
                 <User className="w-4 h-4" /> Profile
              </button>
              <button 
                onClick={() => setActiveTab('api')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 transition-all duration-300 ${activeTab === 'api' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
              >
                 <Shield className="w-4 h-4" /> API Keys
              </button>
              <button 
                onClick={() => setActiveTab('billing')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 transition-all duration-300 ${activeTab === 'billing' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
              >
                 <CreditCard className="w-4 h-4" /> Billing
              </button>
              
              <div className="pt-4 mt-4 border-t border-white/5">
                <button onClick={onLogout} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 text-red-400 hover:bg-red-500/10 transition-colors">
                   <LogOut className="w-4 h-4" /> Disconnect
                </button>
              </div>
           </div>

           {/* Content */}
           <div className="flex-1 p-8 overflow-y-auto custom-scrollbar relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none"></div>
              
              {activeTab === 'profile' && (
                <div className="animate-fade-in-right relative z-10">
                    <div className="flex items-center gap-6 mb-8 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px] shadow-[0_0_20px_rgba(121,40,202,0.4)]">
                            <div className="w-full h-full rounded-full bg-black overflow-hidden relative group cursor-pointer">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.firstName}`} alt="User" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold">EDIT</div>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-2xl text-white tracking-tight">{user.firstName} {user.lastName}</h3>
                            <p className="text-text-secondary text-sm font-mono mb-2">{user.email}</p>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 text-[10px] font-bold border border-green-500/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                {user.plan} PLAN ACTIVE
                            </span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="group">
                                <label className="block text-[10px] uppercase font-bold text-text-tertiary mb-2 group-focus-within:text-primary transition-colors">First Name</label>
                                <input 
                                  type="text" 
                                  value={user.firstName} 
                                  onChange={(e) => onUpdateUser({...user, firstName: e.target.value})}
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-primary/5 text-white transition-all shadow-inner" 
                                />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] uppercase font-bold text-text-tertiary mb-2 group-focus-within:text-primary transition-colors">Last Name</label>
                                <input 
                                  type="text" 
                                  value={user.lastName} 
                                  onChange={(e) => onUpdateUser({...user, lastName: e.target.value})}
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-primary/5 text-white transition-all shadow-inner" 
                                />
                            </div>
                        </div>
                        
                        <div className="group">
                            <label className="block text-[10px] uppercase font-bold text-text-tertiary mb-2 group-focus-within:text-primary transition-colors">Default Model Configuration</label>
                            <div className="relative">
                              <select className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary/50 focus:bg-primary/5 text-white appearance-none cursor-pointer shadow-inner transition-all">
                                  <option>Gemini Veo 3.1 (Preview)</option>
                                  <option>Gemini 1.5 Pro</option>
                              </select>
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-tertiary">
                                <ChevronRight className="w-4 h-4 rotate-90" />
                              </div>
                            </div>
                        </div>
                    </div>
                </div>
              )}

              {activeTab === 'api' && (
                  <div className="animate-fade-in-right space-y-4">
                      <h3 className="text-lg font-bold mb-4">API Configuration</h3>
                      <div className="p-5 bg-black/40 border border-white/10 rounded-xl hover:border-primary/30 transition-colors group">
                          <div className="flex justify-between items-center mb-3">
                              <span className="text-sm font-mono text-text-secondary group-hover:text-white transition-colors">Gemini API Key</span>
                              <span className="text-[10px] px-2 py-0.5 bg-green-500/20 text-green-400 rounded border border-green-500/20">Active</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <code className="flex-1 bg-black/60 p-3 rounded-lg text-xs text-text-tertiary font-mono border border-white/5">sk-proj-••••••••••••••••••••••••</code>
                              <button className="text-primary text-xs font-bold hover:text-white transition-colors px-3 py-2 bg-primary/10 rounded-lg border border-primary/20">Reveal</button>
                          </div>
                      </div>
                      <div className="p-5 bg-black/40 border border-white/10 rounded-xl opacity-60 hover:opacity-100 transition-opacity">
                          <div className="flex justify-between items-center">
                              <span className="text-sm font-mono text-text-secondary">MongoDB Atlas Key</span>
                              <button className="text-[10px] px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/5">Connect</button>
                          </div>
                      </div>
                  </div>
              )}

              {activeTab === 'billing' && (
                  <div className="animate-fade-in-right space-y-4">
                      <div className="bg-gradient-to-br from-primary/20 via-secondary/20 to-transparent p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                               <h3 className="font-bold text-xl mb-1 text-white flex items-center gap-2">CineWeave <span className="bg-white text-black text-[10px] px-2 py-0.5 rounded font-black tracking-tighter">PRO</span></h3>
                               <p className="text-sm text-text-secondary">Unlimited generations and priority processing.</p>
                            </div>
                            <Sparkles className="w-6 h-6 text-yellow-400 fill-yellow-400/20" />
                          </div>
                          
                          <div className="flex items-end gap-1 mb-6">
                              <span className="text-4xl font-bold text-white">$49</span>
                              <span className="text-text-secondary mb-1">/month</span>
                          </div>
                          <button className="w-full py-3 bg-white text-black font-bold rounded-xl text-sm hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">Manage Subscription</button>
                      </div>
                      
                      <div className="text-xs text-text-tertiary text-center mt-4">
                          Next billing date: <span className="text-white font-mono">November 24, 2024</span>
                      </div>
                  </div>
              )}

           </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-[#0f0f15] flex justify-end gap-3">
             <button onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-all">Cancel</button>
             <button onClick={onClose} className="px-8 py-2.5 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold rounded-xl text-sm shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all active:scale-95">
                Save Changes
             </button>
        </div>

      </div>
    </div>
  );
};

export default SettingsModal;