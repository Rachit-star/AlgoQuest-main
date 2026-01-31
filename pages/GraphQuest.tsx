import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { MissionBrief } from '../components/MissionBrief';
import { useNavigate } from 'react-router-dom';

// --- Types ---
interface Node { id: string; x: number; y: number; isTreasure?: boolean; }
interface Edge { from: string; to: string; }
interface Level { name: string; nodes: Node[]; edges: Edge[]; description: string; }

// --- Level Data Definitions ---
const LEVELS: Record<string, Level> = {
  Beginner: {
    name: "Beginner",
    description: "A simple branching tree. Perfect for seeing the clear difference between Ripple (BFS) and Runner (DFS).",
    nodes: [
      { id: 'A', x: 400, y: 50 }, { id: 'B', x: 250, y: 150 }, { id: 'C', x: 550, y: 150 },
      { id: 'D', x: 150, y: 300 }, { id: 'G', x: 650, y: 300, isTreasure: true },
    ],
    edges: [
      { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'G' }
    ]
  },
  Intermediate: {
    name: "Intermediate",
    description: "A cyclic graph with cross-connections. BFS will find the shortcut; DFS might take the scenic route.",
    nodes: [
      { id: 'A', x: 400, y: 50 }, { id: 'B', x: 200, y: 150 }, { id: 'C', x: 600, y: 150 },
      { id: 'D', x: 200, y: 350 }, { id: 'E', x: 400, y: 250 }, { id: 'F', x: 600, y: 350 },
      { id: 'G', x: 400, y: 450, isTreasure: true },
    ],
    edges: [
      { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'E' }, { from: 'C', to: 'E' },
      { from: 'E', to: 'D' }, { from: 'E', to: 'F' }, { from: 'D', to: 'G' }, { from: 'F', to: 'G' }
    ]
  },
  Expert: {
    name: "Expert",
    description: "A dense mesh network. Memory management is key here—DFS risks going very deep before backtracking.",
    nodes: [
      { id: 'A', x: 400, y: 50 }, { id: 'B', x: 200, y: 120 }, { id: 'C', x: 600, y: 120 },
      { id: 'D', x: 150, y: 250 }, { id: 'E', x: 400, y: 250 }, { id: 'F', x: 650, y: 250 },
      { id: 'H', x: 300, y: 400 }, { id: 'I', x: 500, y: 400 }, { id: 'G', x: 400, y: 520, isTreasure: true },
    ],
    edges: [
      { from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
      { from: 'C', to: 'E' }, { from: 'C', to: 'F' }, { from: 'D', to: 'H' }, { from: 'E', to: 'H' },
      { from: 'E', to: 'I' }, { from: 'F', to: 'I' }, { from: 'H', to: 'G' }, { from: 'I', to: 'G' }
    ]
  }
};

const GraphQuest: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState<string>("Beginner");
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [traversalType, setTraversalType] = useState<'BFS' | 'DFS'>('BFS');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBrief, setShowBrief] = useState(true);
  const [userCode, setUserCode] = useState("");
  const [feedback, setFeedback] = useState<{msg: string, type: 'error' | 'success'} | null>(null);
  
  const navigate = useNavigate();
  const timerRef = useRef<number | null>(null);
  const activeLevelData = LEVELS[currentLevel];

  const adjacencyList = activeLevelData.edges.reduce((acc, edge) => {
    if (!acc[edge.from]) acc[edge.from] = [];
    if (!acc[edge.to]) acc[edge.to] = [];
    acc[edge.from].push(edge.to);
    acc[edge.to].push(edge.from);
    return acc;
  }, {} as Record<string, string[]>);

  const getTemplate = (type: 'BFS' | 'DFS', level: string) => {
    return type === 'BFS' 
      ? `// Task: Process nodes layer-by-layer\nlet queue = [startNode];\nwhile(queue.length > 0) {\n  let node = queue.shift();\n  queue.push(...neighbors);\n}`
      : `// Task: Process nodes branch-by-branch\nlet stack = [startNode];\nwhile(stack.length > 0) {\n  let node = stack.pop();\n  stack.push(...neighbors);\n}`;
  };

  const handleRestoreCode = () => {
    setUserCode(getTemplate(traversalType, currentLevel));
    setFeedback(null);
  };

  useEffect(() => {
    setUserCode(getTemplate(traversalType, currentLevel));
    resetScan();
  }, [traversalType, currentLevel]);

  const resetScan = () => {
    setIsPlaying(false); 
    setVisited(new Set()); 
    setActiveNode(null);
    setFeedback(null);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleRunCode = () => {
    if (isPlaying) {
        resetScan();
        return;
    }
    
    const code = userCode.toLowerCase();
    
    if (traversalType === 'BFS') {
      if (code.includes('pop')) {
        setFeedback({ msg: "🚨 LOGIC CONFLICT: '.pop()' is for Stacks. Use '.shift()' for BFS Queue logic.", type: 'error' });
        return;
      }
      if (!code.includes('shift')) {
        setFeedback({ msg: "⚠️ QUEUE ERROR: You aren't removing nodes from the start! Add '.shift()'.", type: 'error' });
        return;
      }
    } else {
      if (code.includes('shift')) {
        setFeedback({ msg: "🚨 LOGIC CONFLICT: '.shift()' is for Queues. Use '.pop()' for DFS Stack logic.", type: 'error' });
        return;
      }
      if (!code.includes('pop')) {
        setFeedback({ msg: "⚠️ STACK ERROR: You aren't removing the latest nodes! Add '.pop()'.", type: 'error' });
        return;
      }
    }

    startTraversal();
  };

  // Keyboard shortcut handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleRunCode();
    }
  };

  const startTraversal = () => {
    setIsPlaying(true);
    let collection = ['A'];
    const localVisited = new Set<string>();

    timerRef.current = window.setInterval(() => {
      if (collection.length === 0) {
        setIsPlaying(false);
        clearInterval(timerRef.current!);
        setFeedback({ msg: "SYSTEM: Path exhausted. Target not found.", type: 'error' });
        return;
      }

      const node = traversalType === 'BFS' ? collection.shift()! : collection.pop()!;
      setActiveNode(node);
      
      if (!localVisited.has(node)) {
        localVisited.add(node);
        setVisited(new Set(localVisited));
        
        const neighbors = (adjacencyList[node] || []).filter(n => !localVisited.has(n));
        collection.push(...neighbors);
        
        if (node === 'G') {
           setIsPlaying(false);
           clearInterval(timerRef.current!);
           setFeedback({ msg: "MISSION SUCCESS: Treasure found at Node G!", type: 'success' });
        }
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-10 bg-slate-950 text-white relative overflow-hidden font-sans">
      <AnimatePresence>
        {showBrief && (
          <MissionBrief 
            title="The Treasure Hunt"
            subtitle="Graph Traversal Engine"
            briefing="Modify the logic below to reach Node G. Remember: BFS uses a Queue (FIFO), DFS uses a Stack (LIFO)."
            objective="Enter logic below. Press CTRL + ENTER to deploy."
            onAccept={() => setShowBrief(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <div>
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">Graph <span className="text-cyan-400">Kingdom</span></h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Sector: {currentLevel}</p>
            </div>
            
            <div className="flex gap-4">
               <div className="bg-white/5 border border-white/10 p-1 rounded-lg flex gap-1">
                 {Object.keys(LEVELS).map(lvl => (
                   <button key={lvl} onClick={() => {setCurrentLevel(lvl); resetScan();}} 
                    className={`px-3 py-1 rounded text-[10px] font-black transition-all ${currentLevel === lvl ? 'bg-indigo-500 text-white' : 'text-slate-500 hover:text-white'}`}>
                     {lvl.toUpperCase()}
                   </button>
                 ))}
               </div>
               <div className="bg-white/5 border border-white/10 p-1 rounded-lg flex gap-1">
                    <button onClick={() => {setTraversalType('BFS'); resetScan();}} className={`px-4 py-1 rounded text-xs font-bold transition-all ${traversalType === 'BFS' ? 'bg-cyan-500 text-white' : 'text-slate-500'}`}>BFS</button>
                    <button onClick={() => {setTraversalType('DFS'); resetScan();}} className={`px-4 py-1 rounded text-xs font-bold transition-all ${traversalType === 'DFS' ? 'bg-rose-500 text-white' : 'text-slate-500'}`}>DFS</button>
               </div>
               <Button onClick={handleRunCode} variant={isPlaying ? 'danger' : 'primary'}>
                 {isPlaying ? 'STOP' : 'START'}
               </Button>
            </div>
          </div>

          <Card className="h-[600px] relative bg-slate-900/50 border-white/5 overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-40">
                {activeLevelData.edges.map((edge, i) => {
                    const from = activeLevelData.nodes.find(n => n.id === edge.from)!;
                    const to = activeLevelData.nodes.find(n => n.id === edge.to)!;
                    const active = visited.has(from.id) && visited.has(to.id);
                    return (
                        <motion.line initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} key={`${currentLevel}-${i}`} 
                            x1={from.x} y1={from.y} x2={to.x} y2={to.y} 
                            stroke={active ? (traversalType === 'BFS' ? '#22d3ee' : '#f43f5e') : '#1e293b'} 
                            strokeWidth={active ? 4 : 2}
                        />
                    );
                })}
            </svg>

            {activeLevelData.nodes.map((node) => (
                <motion.div key={`${currentLevel}-${node.id}`} initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className={`absolute w-14 h-14 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-500
                        ${node.isTreasure ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.4)]' : ''}
                        ${activeNode === node.id ? 'scale-125 z-20 border-white bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.4)]' : 'border-slate-700 bg-slate-800'}
                        ${visited.has(node.id) && !node.isTreasure ? (traversalType === 'BFS' ? 'bg-cyan-500 border-cyan-300' : 'bg-rose-500 border-rose-300') : ''}
                    `}
                    style={{ left: node.x - 28, top: node.y - 28 }}
                >
                    {node.isTreasure ? '💎' : node.id}
                </motion.div>
            ))}
          </Card>
        </div>

        <div className="pt-20">
            <Card className="bg-slate-900/80 border-cyan-500/20 p-6 h-fit min-h-[650px] flex flex-col">
                <div className="mb-6">
                    <h3 className="text-xs font-black tracking-widest uppercase text-slate-500 mb-2">Algorithm Goal</h3>
                    <p className="text-[11px] text-slate-400 italic leading-relaxed">{activeLevelData.description}</p>
                </div>

                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                    <h3 className="text-xs font-black tracking-widest uppercase text-slate-500">Logic Controller</h3>
                    <button onClick={handleRestoreCode} className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold uppercase transition-colors">
                      Restore Template
                    </button>
                </div>
                
                <div className="flex-grow flex flex-col gap-4">
                  <div className="relative">
                    <textarea 
                      className="w-full h-64 bg-black/50 p-4 font-mono text-xs text-cyan-300 rounded-lg border border-white/10 outline-none resize-none focus:border-cyan-500 transition-all"
                      value={userCode} 
                      onChange={(e) => setUserCode(e.target.value)} 
                      onKeyDown={handleKeyDown}
                      spellCheck={false}
                    />
                    <div className="absolute bottom-2 right-2 text-[8px] text-slate-600 font-bold uppercase">
                      CTRL + ENTER to Run
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {feedback && (
                    <motion.div 
                      key={feedback.msg}
                      initial={{ x: -10, opacity: 0 }} 
                      animate={{ x: [0, -10, 10, -10, 10, 0], opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`p-3 rounded text-[10px] font-black uppercase border shadow-lg ${feedback.type === 'error' ? 'bg-rose-500/20 text-rose-400 border-rose-500/50 shadow-rose-500/10' : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50 shadow-cyan-500/10'}`}
                    >
                      {feedback.msg}
                    </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <h4 className="text-xs font-black text-indigo-400 uppercase mb-2">Strategy Tip</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                        {traversalType === 'BFS' 
                          ? 'Think of BFS as a wave expanding from the start. It needs "shift()" to maintain Queue order.' 
                          : 'Think of DFS as a runner following a single path. It needs "pop()" to handle Stack backtracking.'}
                    </p>
                </div>
                <div className="mt-4">
                    <Button variant="outline" onClick={() => navigate('/map')} fullWidth className="text-xs border-slate-700 text-slate-500 hover:text-white">
                        Return to Map
                    </Button>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default GraphQuest;