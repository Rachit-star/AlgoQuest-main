import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';

interface MissionBriefProps {
  title: string;
  subtitle: string;
  briefing: string;
  objective: string;
  onAccept: () => void;
}

export const MissionBrief: React.FC<MissionBriefProps> = ({ title, subtitle, briefing, objective, onAccept }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#020617]/95 backdrop-blur-2xl">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="max-w-3xl w-full relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0B0F1E] shadow-[0_0_100px_-20px_rgba(79,70,229,0.3)]"
      >
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="relative z-10 flex flex-col md:flex-row">
          {/* Left Column: Visual Identity */}
          <div className="w-full md:w-1/3 bg-indigo-600/10 border-b md:border-b-0 md:border-r border-white/5 p-8 flex flex-col justify-center items-center text-center">
             <div className="w-20 h-20 rounded-2xl bg-indigo-500 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.5)] mb-6 animate-pulse">
                <i className="fas fa-satellite-dish text-white text-3xl"></i>
             </div>
             <h3 className="text-indigo-300 font-mono text-xs uppercase tracking-widest mb-1">Incoming Transmission</h3>
             <div className="h-1 w-12 bg-indigo-500 rounded-full"></div>
          </div>

          {/* Right Column: Content */}
          <div className="w-full md:w-2/3 p-10 md:p-12">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-xs font-black text-rose-400 uppercase tracking-[0.3em] mb-3">{subtitle}</h4>
              <h1 className="text-4xl md:text-5xl font-outfit font-black text-white mb-6 leading-tight">{title}</h1>
              
              <div className="space-y-6 mb-10">
                <div>
                  <p className="text-slate-400 text-sm font-mono uppercase tracking-widest mb-2 opacity-70">Situation Report</p>
                  <p className="text-lg text-slate-200 font-light leading-relaxed border-l-2 border-indigo-500 pl-4">{briefing}</p>
                </div>
                
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-4">
                  <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                  <div>
                    <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider block mb-1">Primary Objective</span>
                    <span className="text-emerald-100/80 text-sm">{objective}</span>
                  </div>
                </div>
              </div>

              <Button 
                size="lg" 
                onClick={onAccept} 
                className="w-full md:w-auto py-4 px-10 rounded-xl bg-white text-black hover:bg-indigo-50 hover:scale-[1.02] shadow-[0_0_30px_rgba(255,255,255,0.2)] font-black tracking-widest uppercase text-sm"
              >
                Accept Mission
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};