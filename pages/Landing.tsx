import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { motion } from 'framer-motion';

// --- BACKGROUND COMPONENT (For consistency) ---
const LandingBackground = () => (
  <div className="fixed inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
    {/* Animated Orbs */}
    <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse"></div>
    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 blur-[150px] rounded-full"></div>
    {/* Tech Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
  </div>
);

// --- NEW GLOBAL VISUALIZER PREVIEW COMPONENT ---
const GlobalVisualizerPreview = () => {
  const navigate = useNavigate();
  
  const modules = [
    { name: 'Sorting', icon: 'fa-layer-group', color: 'from-indigo-500', logic: 'Bubble Sort' },
    { name: 'Stacks', icon: 'fa-database', color: 'from-rose-500', logic: 'LIFO' },
    { name: 'Trees', icon: 'fa-tree', color: 'from-emerald-500', logic: 'BST' },
    { name: 'Graphs', icon: 'fa-project-diagram', color: 'from-cyan-500', logic: 'BFS/DFS' },
  ];

  return (
    <Card className="p-1 gap-1 bg-white/5 border-white/10 overflow-hidden">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
        {modules.map((m) => (
          <div key={m.name} className="bg-slate-950/80 p-8 flex flex-col items-center justify-center text-center group transition-all hover:bg-slate-900 cursor-default">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.color} to-transparent opacity-20 group-hover:opacity-40 transition-opacity mb-4 flex items-center justify-center ring-1 ring-white/10`}>
              <i className={`fas ${m.icon} text-2xl text-white`}></i>
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-1">{m.name}</h4>
            <span className="text-white font-bold text-sm">{m.logic}</span>
          </div>
        ))}
      </div>
      
      <div className="p-12 text-center bg-slate-900/50 backdrop-blur-sm">
        <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter italic text-white">
          Universal <span className="text-indigo-500">Analytics</span>
        </h3>
        <p className="text-slate-400 max-w-lg mx-auto mb-8 font-light leading-relaxed">
          Deep-dive into the comparative efficiency of every algorithm in the AlgoQuest ecosystem.
        </p>
        <Button size="lg" className="rounded-xl px-12 shadow-xl shadow-indigo-500/20" onClick={() => navigate('/visualizer')}>
          Open Visualizer Center <i className="fas fa-chart-line ml-3"></i>
        </Button>
      </div>
    </Card>
  );
};

// --- UPDATED QUEST DISCOVERY ---
const QuestDiscovery = () => {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const quests = [
    { id: 'sorting', title: 'Sorting Desert', subtitle: 'The choreography of data', description: 'Break down complex ordering into atomic swaps.', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800', path: '/level', color: 'indigo' },
    { id: 'stack', title: 'Stack Labs', subtitle: 'The foundation of memory', description: 'LIFO logic visualization. Vertical task management.', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800', path: '/stack-lab', color: 'rose' },
    { id: 'bst', title: 'BST Gardens', subtitle: 'Hierarchical intelligence', description: 'Binary trees grown from seeds of logic.', image: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=800', path: '/bst-level', color: 'emerald' },
    { id: 'graphs', title: 'Graph Kingdom', subtitle: 'Topology of Connection', description: 'Traverse complex webs of logic. Master BFS and DFS.', image: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800', path: '/graph-quest', color: 'rose' },
  ];

  return (
    <div className="relative w-full py-16 group/discovery">
      {/* Scroll Buttons */}
      <button onClick={() => scroll('left')} className="absolute left-10 top-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all opacity-0 group-hover/discovery:opacity-100 shadow-2xl backdrop-blur-md">
        <i className="fas fa-chevron-left"></i>
      </button>
      <button onClick={() => scroll('right')} className="absolute right-10 top-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all opacity-0 group-hover/discovery:opacity-100 shadow-2xl backdrop-blur-md">
        <i className="fas fa-chevron-right"></i>
      </button>

      <div ref={scrollRef} className="flex overflow-x-auto gap-10 px-20 pb-16 hide-scrollbar snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing">
        {quests.map((q) => (
          <div key={q.id} className="flex-shrink-0 w-[550px] aspect-[16/10] rounded-[40px] overflow-hidden relative group snap-center border border-white/5 shadow-2xl transition-all duration-700 hover:border-indigo-500/30 cursor-pointer" onClick={() => navigate(q.path)}>
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img src={q.image} alt={q.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-30 group-hover:opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
            </div>
            <div className="absolute inset-0 z-10 p-16 flex flex-col justify-end items-start pointer-events-none">
              <div className={`px-4 py-1 rounded-full border border-${q.color}-500/30 bg-${q.color}-500/10 text-[9px] font-black tracking-[0.4em] uppercase mb-4 text-${q.color}-400`}>
                {q.subtitle}
              </div>
              <h3 className="text-4xl md:text-5xl font-outfit font-black text-white mb-6 group-hover:tracking-wider transition-all duration-700">{q.title}</h3>
              <p className="text-slate-400 text-lg max-w-[90%] transform translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">{q.description}</p>
              
              <div className="mt-10 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all delay-200 transform translate-y-4 group-hover:translate-y-0">
                <div className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-2xl">
                  <i className="fas fa-play text-xs ml-1"></i>
                </div>
                <span className="text-xs font-black tracking-[0.3em] uppercase text-white">Initialize Quest</span>
              </div>
            </div>
          </div>
        ))}
        <div className="flex-shrink-0 w-40"></div>
      </div>
    </div>
  );
};

// --- MAIN LANDING PAGE ---
const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full bg-slate-950 selection:bg-indigo-500 selection:text-white min-h-screen overflow-x-hidden">
      <LandingBackground />
      
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 z-10">
        <div className="max-w-7xl w-full text-center">
          <div className="mb-10 inline-flex items-center gap-4 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl animate-fade-in-up">
            <span className="text-[10px] tracking-[0.3em] font-black text-white/80 uppercase">Experience the Architecture of Logic</span>
          </div>

          <h1 className="text-[12vw] lg:text-[10vw] font-outfit font-black leading-[0.85] tracking-tighter mb-12">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 drop-shadow-2xl">ENGINEER</span><br/>
            <span className="italic font-light text-indigo-500 drop-shadow-[0_0_30px_rgba(99,102,241,0.3)]">YOUR MIND.</span>
          </h1>

          <div className="max-w-3xl mx-auto mb-16 px-6 text-xl md:text-2xl text-slate-400 font-extralight leading-relaxed">
            A cinematic gateway to Data Structures and Algorithms. Interactive modules designed for <span className="text-white font-medium italic underline decoration-indigo-500/50 underline-offset-8">visual mastery</span>.
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <Button size="lg" className="rounded-2xl px-12 py-6 text-lg shadow-[0_0_40px_rgba(79,70,229,0.3)]" onClick={() => document.getElementById('quests')?.scrollIntoView({ behavior: 'smooth' })}>
              Enter Discovery <i className="fas fa-arrow-down ml-3 text-sm opacity-50"></i>
            </Button>
            <div className="hidden md:flex flex-col items-start gap-1">
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Next Evolution</span>
              <span className="text-sm font-bold text-slate-300">Predictive Node Traversal</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUEST SELECTION */}
      <section id="quests" className="relative z-10 py-20 border-t border-white/5 bg-slate-950/30 backdrop-blur-sm">
        <div className="px-10 md:px-20 mb-10">
             <h2 className="text-5xl md:text-6xl font-outfit font-black text-white leading-tight uppercase">CHOOSE YOUR <br/><span className="text-indigo-500 italic tracking-tighter">TRAJECTORY.</span></h2>
             <p className="text-slate-500 mt-6 text-xl font-light max-w-2xl">Select a domain of logic to explore. Each module features a unique interactive workspace for visual learning.</p>
        </div>
        <QuestDiscovery />
      </section>

      {/* VISUALIZER HUB SECTION */}
      <section id="visualizer-hub" className="py-40 px-6 md:px-20 max-w-7xl mx-auto relative z-10 border-t border-white/5">
        <div className="mb-24 flex flex-col items-center text-center">
            <h2 className="text-5xl md:text-7xl font-outfit font-black mb-8 text-white tracking-tighter uppercase">THE <span className="text-indigo-500 italic">COMMAND CENTER.</span></h2>
            <p className="text-slate-400 text-2xl font-extralight leading-relaxed max-w-3xl">
              Don't just play—analyze. Review the <span className="text-indigo-400 font-medium">Efficiency Metrics</span> of every algorithm across all sectors.
            </p>
        </div>

        <GlobalVisualizerPreview />
      </section>

      {/* FOOTER */}
      <footer className="py-32 border-t border-white/5 px-20 z-10 relative bg-black/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/50">
                <i className="fas fa-cube text-white text-xl"></i>
              </div>
              <span className="text-3xl font-outfit font-black tracking-tight text-white">AlgoQuest</span>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
              Redefining algorithmic education through cinematic interaction and visual logic.
            </p>
          </div>
          <p className="text-[10px] text-slate-700 uppercase font-black pt-10 col-span-4 text-center">© 2026 AlgoQuest Labs. All Rights Reserved.</p>
        </div>
      </footer>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Landing;