import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Visualizer: React.FC = () => {
  const navigate = useNavigate();
  const [activePreview, setActivePreview] = useState<'Maze' | 'Lab' | 'Garden' | 'Kingdom'>('Maze');

  const mechanics = {
    Maze: {
      title: "Sorting Maze",
      logic: "Bubble Sort Logic",
      color: "text-indigo-400",
      description: "Uses adjacent comparisons to push the largest values to the end, step by step.",
      visual: (
        <div className="flex items-end justify-center gap-2 h-32">
          {[40, 70, 30, 90, 50].map((h, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [h, i === 1 ? 30 : i === 2 ? 70 : h], 
                backgroundColor: i === 1 || i === 2 ? "#818cf8" : "#1e293b" 
              }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-8 bg-slate-800 rounded-t-md"
              style={{ height: h }}
            />
          ))}
        </div>
      )
    },
    Lab: {
      title: "Stack Lab",
      logic: "LIFO Principle",
      color: "text-rose-400",
      description: "Last-In, First-Out. You can only access the top element, like a stack of plates.",
      visual: (
        <div className="flex flex-col-reverse items-center justify-center gap-1 h-32">
          {[1, 2, 3].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.5, repeat: Infinity, repeatDelay: 1 }}
              className="w-20 h-6 bg-rose-500/30 border border-rose-500 rounded-md"
            />
          ))}
        </div>
      )
    },
    Garden: {
      title: "BST Garden",
      logic: "Binary Search Tree",
      color: "text-emerald-400",
      description: "Left is smaller, Right is larger. This structure allows for O(log n) search speeds.",
      visual: (
        <div className="relative h-32 w-full flex justify-center">
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity }} className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">5</motion.div>
          <div className="absolute top-10 left-1/3 w-6 h-6 rounded-full bg-slate-800 border border-emerald-500/50 flex items-center justify-center text-xs">2</div>
          <div className="absolute top-10 right-1/3 w-6 h-6 rounded-full bg-slate-800 border border-emerald-500/50 flex items-center justify-center text-xs">8</div>
        </div>
      )
    },
    Kingdom: {
      title: "Graph Kingdom",
      logic: "BFS vs DFS",
      color: "text-cyan-400",
      description: "Explores connections between nodes. BFS finds the shortest path; DFS explores deep branches.",
      visual: (
        <div className="flex items-center justify-center h-32 relative">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute w-24 h-24 rounded-full bg-cyan-500/20"
          />
          <div className="flex gap-4">
            <div className="w-4 h-4 rounded-full bg-cyan-400" />
            <div className="w-4 h-4 rounded-full bg-cyan-400" />
          </div>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-6 max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold font-outfit mb-4">Algorithm <span className="text-indigo-500">Visualizer</span></h2>
        <p className="text-slate-400 italic">"Seeing is believing. Understanding is winning."</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left: Navigation Tabs */}
        <div className="lg:col-span-3 space-y-2">
          {Object.keys(mechanics).map((key) => {
            const m = mechanics[key as keyof typeof mechanics];
            return (
              <button
                key={key}
                onClick={() => setActivePreview(key as any)}
                className={`w-full p-4 rounded-xl text-left border transition-all ${
                  activePreview === key 
                  ? 'bg-white/5 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.2)]' 
                  : 'bg-transparent border-white/5 hover:border-white/20'
                }`}
              >
                <h4 className={`font-black uppercase text-xs tracking-widest ${activePreview === key ? m.color : 'text-slate-500'}`}>
                  {m.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Center: Live Animation Card */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePreview}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="h-full flex flex-col justify-between min-h-[400px]">
                <div>
                  <h3 className={`text-2xl font-black mb-2 ${mechanics[activePreview].color}`}>
                    {mechanics[activePreview].logic}
                  </h3>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    {mechanics[activePreview].description}
                  </p>
                </div>

                <div className="bg-black/20 rounded-2xl p-8 border border-white/5 flex items-center justify-center overflow-hidden">
                  {mechanics[activePreview].visual}
                </div>

                <div className="mt-8 flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                  <span className="text-[10px] uppercase font-bold tracking-tighter text-slate-500">Live Simulation Active</span>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Stats Summary */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="text-center bg-indigo-500/5 border-indigo-500/20">
            <h4 className="text-xs uppercase text-slate-500 font-black tracking-widest mb-4">Current Mastery</h4>
            <div className="mb-6">
              <span className="text-6xl font-black text-white">84</span>
              <span className="text-slate-500 font-bold text-xl">%</span>
            </div>
            <Button fullWidth onClick={() => navigate('/progress')} className="shadow-lg">
              CLAIM REWARDS
            </Button>
          </Card>
           
          <Button variant="outline" fullWidth onClick={() => navigate('/level')}>
             GO TO LEVELS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;