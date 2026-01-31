import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Progress: React.FC = () => {
  const navigate = useNavigate();
  const [hoveredWorld, setHoveredWorld] = useState<string | null>(null);

  // 1. STATS STATE
  const [userStats, setUserStats] = useState({
    level: 14,
    xp: 2450,
    mood: "Steady Growth",
    masteredThisWeek: 3
  });

  // 2. WORLD PROGRESS STATE
  const [worlds, setWorlds] = useState([
    { name: "Arrays Valley", progress: 100, color: "bg-emerald-500", shadow: "shadow-[0_0_15px_#10b981]", insight: "Mastered linear traversal" },
    { name: "Sorting Desert", progress: 45, color: "bg-indigo-500", shadow: "shadow-[0_0_15px_#6366f1]", insight: "Optimizing comparisons" },
    { name: "Searching Forest", progress: 12, color: "bg-cyan-500", shadow: "shadow-[0_0_15px_#06b6d4]", insight: "Exploring recursive paths" }
  ]);

  // Data for the Personality Card
  const personalityTraits = [
    { label: "Explorer", icon: "🌱", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", desc: "Prefers discovering multiple solutions." },
    { label: "Visual Thinker", icon: "👁️", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", desc: "Relies on the visualizer for debugging." },
    { label: "Risk-Averse", icon: "🛡️", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", desc: "Double-checks logic before execution." }
  ];

  const handleRestartProgress = () => {
    const confirmReset = window.confirm("Are you sure? This will reset Level to 1 and XP to 200.");
    if (confirmReset) {
      setUserStats({ level: 1, xp: 200, mood: "Fresh Start", masteredThisWeek: 0 });
      setWorlds(worlds.map(w => ({ ...w, progress: 0 })));
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-6 max-w-7xl mx-auto bg-[#020617] relative overflow-hidden font-sans text-slate-200">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10">
        
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-white/5 pb-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-2 mb-2">
                <div className="h-[2px] w-8 bg-indigo-500"></div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Pilot Profile</p>
            </div>
            <h2 className="text-5xl font-outfit font-black tracking-tighter text-white mb-3">COMMANDER <span className="text-slate-500">LOG</span></h2>
            
            <div className="flex items-center gap-4">
              <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{userStats.mood}</span>
              </div>
              <p className="text-xs text-slate-500 font-mono">ID: ALGO-8842 // Top 15%</p>
            </div>
          </motion.div>
          
          {/* Stats HUD */}
          <div className="flex bg-[#0B0F1E] border border-white/10 rounded-2xl p-2 shadow-2xl">
            <div className="px-6 py-3 border-r border-white/5 flex flex-col items-center">
                <span className="text-[10px] text-amber-500/70 font-black uppercase tracking-widest mb-1">Rank</span>
                <span className="text-2xl font-black text-white">{userStats.level}</span>
            </div>
            <div className="px-6 py-3 flex flex-col items-center">
                <span className="text-[10px] text-indigo-500/70 font-black uppercase tracking-widest mb-1">XP Points</span>
                <span className="text-2xl font-black text-white">{userStats.xp.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* --- MAIN DASHBOARD GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* SECTOR COMPLETION (Left 2/3) */}
          <Card className="lg:col-span-2 bg-[#0B0F1E] border-white/5 flex flex-col justify-center h-full" glowColor="indigo">
            <div className="flex items-center gap-3 mb-8">
               <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20"><i className="fas fa-globe text-indigo-400"></i></div>
               <div>
                   <h3 className="font-bold text-lg text-white uppercase tracking-wide leading-none">Sector Status</h3>
                   <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Real-time Synchronization</p>
               </div>
            </div>
            
            <div className="space-y-8 px-2">
              {worlds.map((world, index) => (
                <div key={index} className="relative group" onMouseEnter={() => setHoveredWorld(world.name)} onMouseLeave={() => setHoveredWorld(null)}>
                  <div className="flex justify-between mb-3 items-end">
                    <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors uppercase tracking-wider">{world.name}</span>
                    <span className="text-xl font-black text-white font-mono">{world.progress}%</span>
                  </div>
                  
                  {/* Progress Bar Container */}
                  <div className="w-full h-3 bg-slate-900 rounded-sm overflow-hidden border border-white/5 relative">
                    {/* Grid Lines inside bar */}
                    <div className="absolute inset-0 w-full h-full" style={{ backgroundImage: 'linear-gradient(90deg, transparent 98%, rgba(0,0,0,0.5) 98%)', backgroundSize: '20px 100%' }}></div>
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${world.progress}%` }} transition={{ duration: 1.2, delay: index * 0.2, ease: "easeOut" }}
                      className={`h-full ${world.color} ${world.shadow}`}
                    ></motion.div>
                  </div>

                  {/* Hover Insight */}
                  <AnimatePresence>
                    {hoveredWorld === world.name && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                        className="absolute top-10 left-0 text-[10px] font-mono text-indigo-300 mt-1 flex items-center gap-2"
                      >
                        <i className="fas fa-info-circle"></i> {world.insight}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Card>

          {/* NEURAL ANALYSIS (Right 1/3) */}
          <div className="flex flex-col gap-4 h-full">
             <Card className="bg-[#0B0F1E] border-white/5 flex-1" glowColor="emerald">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-emerald-500/10 rounded-lg"><i className="fas fa-brain text-emerald-400"></i></div>
                   <h3 className="font-bold text-sm text-white uppercase tracking-wide">Neural Strength</h3>
                </div>
                <div className="p-4 bg-emerald-900/10 rounded-xl border border-emerald-500/20">
                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mb-2">Detected</p>
                    <p className="text-xs text-emerald-100/80 leading-relaxed font-medium">
                        Excellent visual pattern recognition in linear data structures.
                    </p>
                </div>
             </Card>

             <Card className="bg-[#0B0F1E] border-white/5 flex-1" glowColor="rose">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-rose-500/10 rounded-lg"><i className="fas fa-exclamation-triangle text-rose-400"></i></div>
                   <h3 className="font-bold text-sm text-white uppercase tracking-wide">Focus Area</h3>
                </div>
                <div className="p-4 bg-rose-900/10 rounded-xl border border-rose-500/20">
                    <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest mb-2">Optimization Needed</p>
                    <p className="text-xs text-rose-100/80 leading-relaxed font-medium">
                        Predicting time complexity before code execution.
                    </p>
                </div>
             </Card>
          </div>
        </div>

        {/* --- COGNITIVE SIGNATURE --- */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="mb-6 flex items-center gap-4">
             <div className="h-px bg-white/10 flex-grow"></div>
             <h3 className="font-bold text-xl text-white flex items-center gap-2 uppercase tracking-widest">
                <i className="fas fa-fingerprint text-indigo-500"></i> Cognitive Signature
             </h3>
             <div className="h-px bg-white/10 flex-grow"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {personalityTraits.map((trait, i) => (
              <Card key={i} className="bg-[#0B0F1E] border-white/5 hover:border-white/10 hover:bg-[#111629] transition-all group" hoverable>
                <div className="flex flex-col items-center text-center p-2">
                  <div className={`text-3xl mb-4 p-4 rounded-2xl ${trait.bg} group-hover:scale-110 transition-transform duration-300`}>
                      {trait.icon}
                  </div>
                  <h4 className={`font-black text-sm ${trait.color} uppercase tracking-widest mb-2`}>{trait.label}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">{trait.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* --- FOOTER ACTIONS --- */}
        <div className="flex justify-center pb-10">
           <div className="w-full max-w-md space-y-4">
              <Button fullWidth onClick={() => navigate('/bst-level')} className="py-4 text-sm shadow-xl shadow-indigo-500/20">
                 RESUME TRAINING <i className="fas fa-chevron-right ml-2"></i>
              </Button>
              <button 
                onClick={handleRestartProgress}
                className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-rose-500 transition-colors"
              >
                 <i className="fas fa-skull mr-2"></i> Factory Reset Profile
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Progress;