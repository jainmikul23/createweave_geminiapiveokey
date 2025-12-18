import React from 'react';
import { X, ExternalLink, Database, Server, Code } from 'lucide-react';
import { MOCK_MONGO_DOC } from '../constants';

interface MongoViewerProps {
  isOpen: boolean;
  onClose: () => void;
  // liveDocument is optional in revert, effectively unused if we use constant
  liveDocument?: any; 
  lastOperation?: string;
}

const MongoViewer: React.FC<MongoViewerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const jsonString = JSON.stringify(MOCK_MONGO_DOC, null, 2);
  const jsonLines = jsonString.split('\n');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-4xl bg-[#0a0a0f] rounded-xl border border-white/10 shadow-[0_0_100px_rgba(0,255,157,0.1)] overflow-hidden animate-fade-in-up flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5 bg-[#12121a]">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 shadow-[0_0_15px_rgba(0,255,157,0.2)]">
                <Database className="w-5 h-5 text-green-500" />
            </div>
            <div>
                <span className="text-white font-bold font-heading text-base block tracking-wide">MongoDB Atlas <span className="text-green-500 text-[9px] px-1.5 py-0.5 bg-green-500/10 rounded border border-green-500/20 ml-2 align-middle animate-pulse">CONNECTED</span></span>
                <span className="text-[10px] text-text-tertiary flex items-center gap-1 font-mono mt-0.5">
                   <Server className="w-3 h-3" /> aws-us-east-1.cluster0.mongodb.net
                </span>
            </div>
          </div>
          <button onClick={onClose} className="text-text-tertiary hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
        </div>

        {/* JSON Content */}
        <div className="flex-1 flex overflow-hidden">
            {/* Line Numbers */}
            <div className="w-12 bg-[#050508] border-r border-white/5 pt-6 text-right pr-3 font-mono text-[10px] text-white/20 select-none">
                {jsonLines.map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>

            {/* Code */}
            <div className="flex-1 p-6 font-mono text-xs overflow-auto custom-scrollbar bg-[#050508]">
               <pre className="text-gray-300 font-medium leading-relaxed">
                 <span dangerouslySetInnerHTML={{
                   __html: jsonString
                     .replace(/"_id": "(.*)"/g, '"_id": "<span class="text-orange-300">$1</span>"')
                     .replace(/"status": "(.*)"/g, '"status": "<span class="text-green-400 font-bold">$1</span>"')
                     .replace(/"prompt": "(.*)"/g, '"prompt": "<span class="text-blue-300">$1</span>"')
                 }} />
               </pre>
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#12121a] border-t border-white/5 flex justify-between items-center">
           <div className="flex gap-2 items-center">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               <span className="text-[10px] text-green-400 font-bold font-mono tracking-wider">REPLICA_SET_PRIMARY</span>
           </div>
           <div className="flex gap-3">
               <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs flex items-center gap-2 text-text-secondary hover:text-white hover:bg-white/10 transition-all active:scale-95 shadow-lg">
                 <Code className="w-3 h-3" /> Raw BSON
               </button>
               <button className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg text-xs flex items-center gap-2 text-green-400 hover:bg-green-500/20 transition-all active:scale-95 shadow-[0_0_15px_rgba(0,255,157,0.1)]">
                 <ExternalLink className="w-3 h-3" /> Atlas Dashboard
               </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MongoViewer;