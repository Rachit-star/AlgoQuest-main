import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Self-Contained Components ---
const StyledCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md shadow-xl ${className || ''}`}>
    {children}
  </div>
);

const StyledButton = ({ onClick, children, variant }: { onClick: () => void, children: React.ReactNode, variant: 'primary' | 'danger' | 'outline' }) => {
  const styles = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20",
    danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-500/20",
    outline: "border border-slate-700 hover:bg-white/5 text-slate-300"
  };
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${styles[variant]}`}>
      {children}
    </button>
  );
};

const StackLab = () => {
  const [stack, setStack] = useState<string[]>(["google.com", "github.com"]);
  const [inputValue, setInputValue] = useState('');
  const [mode, setMode] = useState<'scenario' | 'sandbox'>('sandbox');
  const [history, setHistory] = useState<{msg: string, type: string}[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPeeking, setIsPeeking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeCodeLine, setActiveCodeLine] = useState<string | null>(null);

  const addLog = (msg: string, type: 'push' | 'pop' | 'error') => {
    setHistory(prev => [{ msg, type }, ...prev].slice(0, 5));
  };

  const handlePush = () => {
    const val = inputValue.trim() !== '' 
      ? inputValue 
      : (mode === 'scenario' ? "Scenario_Data" : "Custom_Data");

    if (stack.length >= 8) {
      setError("STACK OVERFLOW! The stack is full.");
      addLog("Overflow Error!", "error");
      setActiveCodeLine('error');
      return;
    }

    setActiveCodeLine('push');
    setStack([...stack, val]);
    addLog(`Pushed: ${val}`, "push");
    setInputValue('');
    setError(null);
    setIsSuccess(true);
    setTimeout(() => {
        setIsSuccess(false);
        setActiveCodeLine(null);
    }, 800);
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setError("STACK UNDERFLOW! Nothing left to pop.");
      addLog("Underflow Error!", "error");
      setActiveCodeLine('error');
      return;
    }
    setActiveCodeLine('pop');
    const popped = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    addLog(`Popped: ${popped}`, "pop");
    setError(null);
    setTimeout(() => setActiveCodeLine(null), 800);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setError("PEEK ERROR: Stack is empty!");
      return;
    }
    setActiveCodeLine('peek');
    setIsPeeking(true);
    setTimeout(() => {
        setIsPeeking(false);
        setActiveCodeLine(null);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 pt-24 font-sans overflow-x-hidden">
      
      {/* 1. HEADER SECTION */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div className="z-10">
          <h1 className="text-3xl font-black tracking-tighter italic text-indigo-400">STACK_ENGINE</h1>
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest">LIFO Visualization Mode</p>
        </div>
        
        <div className="flex bg-slate-900 border border-white/5 p-1 rounded-xl z-10">
          <button onClick={() => setMode('scenario')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'scenario' ? 'bg-indigo-600' : 'text-slate-500'}`}>Learn Scenarios</button>
          <button onClick={() => setMode('sandbox')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'sandbox' ? 'bg-indigo-600' : 'text-slate-500'}`}>Free Sandbox</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        
        {/* LEFT: INPUT BOX */}
        <div className="lg:col-span-4 space-y-6">
          <StyledCard className="p-6 border-indigo-500/20">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Command Terminal</h2>
            
            <div className="space-y-4">
              <div className="relative">
                <input 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePush()}
                  placeholder="Enter custom text here..."
                  className="w-full bg-black/60 border border-indigo-500/30 rounded-xl p-4 text-sm focus:border-indigo-500 outline-none placeholder:text-slate-700"
                />
                <div className="absolute right-3 top-4 text-[10px] text-indigo-500/50 font-bold">READY</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <StyledButton onClick={handlePush} variant="primary">PUSH DATA</StyledButton>
                <StyledButton onClick={handlePop} variant="danger">POP TOP</StyledButton>
              </div>
              <StyledButton onClick={handlePeek} variant="outline">PEEK (LOOK)</StyledButton>
            </div>
          </StyledCard>

          <StyledCard className="p-5 bg-indigo-500/5 border-indigo-500/10">
            <p className="text-[10px] text-indigo-400 font-bold uppercase mb-2">Concept Guide</p>
            <p className="text-xs text-slate-400 leading-relaxed italic">
              {mode === 'sandbox' 
                ? "In Sandbox, you control the memory. Try Pushing 8 items to see 'Overflow', or Popping an empty list to see 'Underflow'."
                : "A Stack is like a stack of plates. You can only add or remove from the TOP."}
            </p>
          </StyledCard>
        </div>

        {/* CENTER: THE VISUALIZER */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <AnimatePresence>
            {error && (
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="absolute top-0 z-50 bg-rose-600 px-6 py-2 rounded-full text-[10px] font-black shadow-2xl">
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div 
            animate={{ 
              borderColor: isSuccess ? '#10b981' : (error ? '#e11d48' : '#1e293b'),
              scale: isSuccess ? 1.02 : 1
            }}
            className="relative w-full max-w-[280px] h-[500px] border-x-4 border-b-4 rounded-b-[3rem] bg-slate-900/20 shadow-inner flex flex-col-reverse p-6 gap-3 transition-colors duration-300"
          >
            <AnimatePresence mode="popLayout">
              {stack.map((item, idx) => {
                const isTop = idx === stack.length - 1;
                return (
                  <motion.div
                    key={`${idx}-${item}`}
                    layout
                    initial={{ y: -500, opacity: 0, scale: 0.8 }}
                    animate={{ 
                      y: 0, opacity: 1, scale: 1,
                      backgroundColor: (isPeeking && isTop) ? '#6366f1' : '#1e293b',
                      borderColor: isTop ? '#818cf8' : '#334155',
                      boxShadow: (isPeeking && isTop) ? "0 0 20px rgba(99,102,241,0.5)" : "none"
                    }}
                    exit={{ 
                      x: 600, 
                      rotate: 45, 
                      opacity: 0, 
                      filter: 'blur(8px)',
                      transition: { duration: 0.4 } 
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="h-12 w-full rounded-xl border-2 flex items-center justify-center font-bold text-xs shadow-lg relative bg-slate-800"
                  >
                    {item}
                    {isTop && (
                      <div className="absolute -left-14 text-[10px] font-black text-indigo-400">TOP</div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
            
            {stack.length === 0 && (
              <div className="h-full flex items-center justify-center text-slate-800 font-black tracking-widest text-sm uppercase">Buffer_Empty</div>
            )}
          </motion.div>
        </div>

        {/* RIGHT: LOGS, COMPLEXITY & CODE BOX */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* CODE MONITOR BOX - Visible in Learn Mode */}
          {mode === 'scenario' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <StyledCard className="p-5 bg-black/40 border-indigo-500/30 font-mono">
                <h3 className="text-[10px] font-black text-indigo-400 uppercase mb-3">Logic Execution</h3>
                <div className="text-[11px] space-y-2">
                  <div className={`transition-colors duration-200 p-1 rounded ${activeCodeLine === 'push' ? 'bg-indigo-600/40 text-white' : 'text-slate-500'}`}>
                    <span className="text-indigo-500">push</span>(val) {'{'} stack[top++] = val; {'}'}
                  </div>
                  <div className={`transition-colors duration-200 p-1 rounded ${activeCodeLine === 'pop' ? 'bg-rose-600/40 text-white' : 'text-slate-500'}`}>
                    <span className="text-rose-500">pop</span>() {'{'} return stack[--top]; {'}'}
                  </div>
                  <div className={`transition-colors duration-200 p-1 rounded ${activeCodeLine === 'peek' ? 'bg-amber-600/40 text-white' : 'text-slate-500'}`}>
                    <span className="text-amber-500">peek</span>() {'{'} return stack[top - 1]; {'}'}
                  </div>
                  <div className={`transition-colors duration-200 p-1 rounded ${activeCodeLine === 'error' ? 'bg-red-900/40 text-red-400' : 'text-slate-700'}`}>
                    if (top &gt;= MAX) <span className="italic">// Overflow Check</span>
                  </div>
                </div>
              </StyledCard>
            </motion.div>
          )}

          <StyledCard className="flex-1 p-6">
             <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Memory History</h3>
             <div className="space-y-3">
              <AnimatePresence initial={false}>
                {history.map((log, i) => (
                  <motion.div 
                    key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg border text-[10px] font-mono ${
                      log.type === 'push' ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' : 
                      log.type === 'pop' ? 'border-indigo-500/20 bg-indigo-500/5 text-indigo-400' : 
                      'border-rose-500/20 bg-rose-500/5 text-rose-400'
                    }`}
                  >
                    {log.msg}
                  </motion.div>
                ))}
              </AnimatePresence>
             </div>
          </StyledCard>

          <StyledCard className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Time Complexity</p>
                <p className="text-2xl font-black text-indigo-400">O(1)</p>
              </div>
              <div className="h-12 w-[2px] bg-white/5 mx-4" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Space</p>
                <p className="text-2xl font-black text-indigo-400">O(N)</p>
              </div>
            </div>
          </StyledCard>
        </div>
      </div>
    </div>
  );
};

export default StackLab;