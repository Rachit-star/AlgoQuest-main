import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

// --- BACKGROUND COMPONENT ---
const MapBackground = () => (
  <div className="fixed inset-0 z-0 bg-[#020617] overflow-hidden pointer-events-none">
    {/* Animated Gradient Orbs */}
    <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full mix-blend-screen animate-pulse"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen"></div>
    
    {/* Grid Overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
  </div>
);

const worlds = [
  {
    id: 'sorting',
    title: 'Sorting Desert',
    subtitle: 'Sector 01',
    description: 'Master the shifting sands of data. Visualize Bubble, Selection, and Merge sort mechanics.',
    icon: 'fa-arrow-up-wide-short',
    theme: 'amber', // Amber/Orange theme
    isLocked: false,
  },
  {
    id: 'stack',
    title: 'Stack Laboratory',
    subtitle: 'Sector 02',
    description: 'Enter the LIFO chamber. Experiment with push/pop operations in a vertical memory tank.',
    icon: 'fa-layer-group',
    theme: 'indigo', // Indigo/Blue theme
    isLocked: false,
  },
  {
    id: 'bst',
    title: 'BST Garden',
    subtitle: 'Sector 03',
    description: 'Cultivate logic trees. Watch binary nodes find their roots in a recursive ecosystem.',
    icon: 'fa-tree',
    theme: 'emerald', // Emerald/Green theme
    isLocked: false,
  },
  {
    id: 'graphs',
    title: 'Graph Kingdom',
    subtitle: 'Sector 04',
    description: 'Navigate the interconnected web. Traverse nodes using BFS and DFS protocols.',
    icon: 'fa-network-wired',
    theme: 'rose', // Rose/Red theme
    isLocked: false,
  },
];

const WorldMap = () => {
  const navigate = useNavigate();

  const handleEnterWorld = (id: string) => {
    if (id === 'sorting') navigate('/level');
    else if (id === 'stack') navigate('/stack-lab');
    else if (id === 'bst') navigate('/bst-level');
    else if (id === 'graphs') navigate('/graph-quest');
  };

  // Helper to get color classes based on theme
  const getThemeClasses = (theme: string) => {
    switch (theme) {
      case 'amber': return 'border-amber-500/30 shadow-amber-500/10 hover:border-amber-400 hover:shadow-amber-500/30 text-amber-400';
      case 'indigo': return 'border-indigo-500/30 shadow-indigo-500/10 hover:border-indigo-400 hover:shadow-indigo-500/30 text-indigo-400';
      case 'emerald': return 'border-emerald-500/30 shadow-emerald-500/10 hover:border-emerald-400 hover:shadow-emerald-500/30 text-emerald-400';
      case 'rose': return 'border-rose-500/30 shadow-rose-500/10 hover:border-rose-400 hover:shadow-rose-500/30 text-rose-400';
      default: return 'border-white/10 text-white';
    }
  };

  return (
    <div className="relative min-h-screen text-slate-200 font-sans selection:bg-indigo-500/30">
      <MapBackground />

      <div className="relative z-10 pt-28 pb-32 px-6 max-w-[1400px] mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-24 text-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
            </span>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-300">System Online</span>
          </div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white font-outfit drop-shadow-2xl">
            ALGORITHM <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">CARTOGRAPHY</span>
          </h2>
          <p className="text-slate-400 font-light text-xl max-w-2xl mx-auto leading-relaxed">
            Select a neural sector to begin your training sequence.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {worlds.map((world) => {
            const themeClass = getThemeClasses(world.theme);
            
            return (
              <div 
                key={world.id}
                className={`
                  group relative flex flex-col h-full
                  bg-[#0B0F1E]/80 backdrop-blur-xl
                  border-2 ${themeClass}
                  rounded-[2.5rem] p-8
                  transition-all duration-500 ease-out
                  hover:-translate-y-2 hover:bg-[#0f1426]
                `}
              >
                {/* Header Icon & Subtitle */}
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-black/40 border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-500 ${themeClass.split(' ')[4]}`}>
                    <i className={`fas ${world.icon} text-3xl`}></i>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white/5 px-3 py-1 rounded-full">
                    {world.subtitle}
                  </span>
                </div>

                <h3 className="text-3xl font-black text-white mb-4 font-outfit leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
                  {world.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-7 mb-8 font-medium border-l-2 border-white/10 pl-4 group-hover:border-white/30 transition-colors">
                  {world.description}
                </p>

                <div className="mt-auto">
                  <Button 
                    variant={world.isLocked ? 'outline' : 'primary'} 
                    disabled={world.isLocked}
                    onClick={() => handleEnterWorld(world.id)}
                    fullWidth
                    className={world.isLocked ? 'opacity-50' : ''}
                  >
                    {world.isLocked ? <><i className="fas fa-lock text-xs"></i> Locked</> : <><i className="fas fa-play text-xs"></i> Initialize</>}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorldMap;