import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-dom-confetti';

// --- Type Definitions ---
type Mode = 'sandbox' | 'challenge';
type Mood = 'happy' | 'neutral' | 'unbalanced' | 'skewed' | 'empty';
type CodeTab = 'logic' | 'fill' | 'full';

interface BSTNode {
  value: number;
  left?: BSTNode;
  right?: BSTNode;
  x: number;
  y: number;
  level: number;
}

interface ChallengeStep {
  type: 'insert' | 'find';
  value: number;
  description: string;
  targetParent?: number;
  targetDirection?: 'left' | 'right';
}

interface Challenge {
  title: string;
  initialTree?: number[];
  steps: ChallengeStep[];
  completionMessage: string;
}

const challenges: Challenge[] = [
  {
    title: 'Challenge 1: The Root',
    initialTree: [],
    steps: [{ type: 'insert', value: 50, description: 'The garden is empty. Plant the first seed (50) at the root.' }],
    completionMessage: 'The root is planted!'
  },
  {
    title: 'Challenge 2: Branching Out',
    initialTree: [50],
    steps: [
      { type: 'insert', value: 30, targetParent: 50, targetDirection: 'left', description: 'Plant 30. Does it go left or right of 50?' },
      { type: 'insert', value: 70, targetParent: 50, targetDirection: 'right', description: 'Now plant 70.' },
    ],
    completionMessage: 'Left for smaller, Right for larger!'
  },
  {
    title: 'Challenge 3: Deeper Roots',
    initialTree: [50, 30, 70],
    steps: [
      { type: 'insert', value: 20, targetParent: 30, targetDirection: 'left', description: 'Plant 20 by navigating from the root.' },
      { type: 'insert', value: 80, targetParent: 70, targetDirection: 'right', description: 'Now plant 80.' },
    ],
    completionMessage: 'You are mastering the hierarchy!'
  },
  {
    title: 'Challenge 4: Finding a Node',
    initialTree: [50, 30, 70, 20, 40, 60, 80],
    steps: [{ type: 'find', value: 60, description: 'Find the node with value 60. Click the correct node in the tree.' }],
    completionMessage: 'Excellent! Finding nodes in a BST is O(log n) efficiency.'
  }
];

const FeedbackMessage: React.FC<{ type: 'success' | 'error' | 'info', message: string }> = ({ type, message }) => {
  const colors = {
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    error: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    info: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  };
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      exit={{ y: 50, opacity: 0 }}
      className={`fixed bottom-32 left-1/2 -translate-x-1/2 p-4 rounded-xl shadow-2xl z-50 backdrop-blur-md border font-mono text-sm ${colors[type]}`}
    >
      {message}
    </motion.div>
  );
};

const BSTLevel: React.FC = () => {
  const [root, setRoot] = useState<BSTNode | null>(null);
  const [inputValue, setInputValue] = useState<number>(Math.floor(Math.random() * 100));
  const [mode, setMode] = useState<Mode>('challenge');
  const [nodeCount, setNodeCount] = useState(0); 
  const navigate = useNavigate();

  // Code Panel State
  const [activeTab, setActiveTab] = useState<CodeTab>('logic');
  const [fillGaps, setFillGaps] = useState({ b1: '', b2: '', b3: '' });
  const [fullCode, setFullCode] = useState('');
  const [codeFeedback, setCodeFeedback] = useState<{ type: 'success' | 'error', message: string, tab: CodeTab } | null>(null);

  const [challengeIndex, setChallengeIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info', message: string } | null>(null);
  const [isChallengeComplete, setIsChallengeComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [actionError, setActionError] = useState<{ parent: number, direction: 'left' | 'right' } | null>(null);
  const [shakeTree, setShakeTree] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const currentChallenge = challenges[challengeIndex] || challenges[0];
  const currentStep = currentChallenge.steps[stepIndex] || currentChallenge.steps[0];

  useEffect(() => {
    if (!root || !containerRef.current) { setScale(1); setOffset({ x: 0, y: 0 }); return; }
    const nodes: BSTNode[] = [];
    const collectNodes = (node: BSTNode) => {
      nodes.push(node);
      if (node.left) collectNodes(node.left);
      if (node.right) collectNodes(node.right);
    };
    collectNodes(root);
    
    // Auto-scaling logic
    const minX = Math.min(...nodes.map(n => n.x)) - 80;
    const maxX = Math.max(...nodes.map(n => n.x)) + 80;
    const minY = Math.min(...nodes.map(n => n.y)) - 80;
    const maxY = Math.max(...nodes.map(n => n.y)) + 200;
    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;
    const scaleX = containerWidth / (maxX - minX);
    const scaleY = containerHeight / (maxY - minY);
    const newScale = Math.min(scaleX, scaleY, 0.9);
    
    setScale(newScale);
    setOffset({ x: (containerWidth / 2) - ((minX + maxX) / 2) * newScale, y: 20 });
  }, [root]);

  const getTreeStats = useCallback((node: BSTNode | null): { height: number; balance: number } => {
    if (!node) return { height: 0, balance: 0 };
    const left = getTreeStats(node.left || null);
    const right = getTreeStats(node.right || null);
    return { height: Math.max(left.height, right.height) + 1, balance: left.height - right.height };
  }, []);

  const treeMood = useMemo((): Mood => {
    if (!root) return 'empty';
    const stats = getTreeStats(root);
    const b = Math.abs(stats.balance);
    return b === 0 ? 'happy' : b === 1 ? 'neutral' : b === 2 ? 'unbalanced' : 'skewed';
  }, [root, getTreeStats]);

  const moodConfig = {
    happy: { emoji: '🌳', text: 'Perfectly Balanced', color: 'text-emerald-400', glow: 'shadow-[0_0_30px_rgba(16,185,129,0.2)]' },
    neutral: { emoji: '🌿', text: 'Healthy Growth', color: 'text-emerald-400', glow: '' },
    unbalanced: { emoji: '🍃', text: 'Leaning slightly...', color: 'text-amber-400', glow: '' },
    skewed: { emoji: '🥀', text: 'Heavy & Inefficient!', color: 'text-rose-400', glow: 'shadow-[0_0_30px_rgba(244,63,94,0.2)]' },
    empty: { emoji: '🏜️', text: 'Awaiting Seeds', color: 'text-slate-500', glow: '' },
  };

  const insertNode = useCallback((val: number, existingRoot: BSTNode | null): BSTNode => {
    const create = (v: number, x: number, y: number, l: number): BSTNode => ({ value: v, x, y, level: l });
    if (!existingRoot) return create(val, 500, 50, 1);
    const newRoot = JSON.parse(JSON.stringify(existingRoot));
    const traverse = (node: BSTNode) => {
      const xOff = 250 / (node.level + 1);
      if (val < node.value) {
        if (!node.left) node.left = create(val, node.x - xOff, node.y + 80, node.level + 1);
        else traverse(node.left);
      } else if (val > node.value) {
        if (!node.right) node.right = create(val, node.x + xOff, node.y + 80, node.level + 1);
        else traverse(node.right);
      }
    };
    traverse(newRoot);
    return newRoot;
  }, []);

  useEffect(() => {
    setStepIndex(0); setNodeCount(0); setIsChallengeComplete(false); setShowConfetti(false);
    if (mode === 'challenge') {
      let treeRoot: BSTNode | null = null;
      (challenges[challengeIndex]?.initialTree || []).forEach(val => { treeRoot = insertNode(val, treeRoot); });
      setRoot(treeRoot);
      setNodeCount(challenges[challengeIndex]?.initialTree?.length || 0);
      setFeedback({ type: 'info', message: challenges[challengeIndex]?.steps[0]?.description });
    } else { setRoot(null); }
  }, [mode, challengeIndex, insertNode]);

  const advanceChallenge = () => {
    setNodeCount(prev => prev + 1);
    if (stepIndex + 1 >= currentChallenge.steps.length) {
      setIsChallengeComplete(true);
      setFeedback({ type: 'success', message: currentChallenge.completionMessage });
      if (challengeIndex === challenges.length - 1) setShowConfetti(true);
    } else {
      setStepIndex(s => s + 1);
      setFeedback({ type: 'info', message: currentChallenge.steps[stepIndex + 1].description });
    }
  };

  const handlePlaceholderClick = (parentValue: number, direction: 'left' | 'right') => {
    if (isChallengeComplete || currentStep?.type !== 'insert') return;
    if (!root && currentStep?.value) { setRoot(insertNode(currentStep.value, null)); advanceChallenge(); return; }
    if (currentStep.targetParent === parentValue && currentStep.targetDirection === direction) {
      setRoot(prev => insertNode(currentStep.value, prev));
      advanceChallenge();
    } else {
      setFeedback({ type: 'error', message: 'BST Logic: Smaller Left, Larger Right!' });
      setActionError({ parent: parentValue, direction });
      setShakeTree(true);
      setTimeout(() => { setActionError(null); setShakeTree(false); }, 500);
    }
  };

  const handlePracticeCheck = () => {
    if (activeTab === 'fill') {
      const b1 = fillGaps.b1.toLowerCase().trim().replace(';', '');
      const b2 = fillGaps.b2.toLowerCase().trim();
      const b3 = fillGaps.b3.toLowerCase().trim();
      
      const isB1Correct = ['!root', 'root==null', 'root==nullptr', 'root==0', 'null==root'].includes(b1.replace(/\s/g, ''));
      const isB2Correct = b2 === 'left';
      const isB3Correct = b3 === 'right';

      if (isB1Correct && isB2Correct && isB3Correct) {
        setCodeFeedback({ type: 'success', message: "🌟 Logic gaps filled! BST mastery unlocked!", tab: 'fill' });
      } else {
        setCodeFeedback({ type: 'error', message: "❌ Error: Base case should check for null, then recurse left/right.", tab: 'fill' });
      }
    } else if (activeTab === 'full') {
      const sanitized = fullCode.toLowerCase().replace(/\s/g, '');
      if (sanitized.includes('if(!root)') && sanitized.includes('root->left=') && sanitized.includes('root->right=')) {
        setCodeFeedback({ type: 'success', message: "🏆 Mastery Achieved! Logic verified.", tab: 'full' });
      } else {
        setCodeFeedback({ type: 'error', message: "❌ Error: Check your null return or assignments.", tab: 'full' });
      }
    }
  };

  const renderTree = (node: BSTNode | undefined): React.ReactNode[] => {
    if (!node) return [];
    let elements: React.ReactNode[] = [];
    
    // Render Placeholders for Challenge Mode
    if (mode === 'challenge' && currentStep?.type === 'insert' && !isChallengeComplete) {
      const xOff = 250 / (node.level + 1);
      (['left', 'right'] as const).forEach(side => {
        if (!node[side]) {
            elements.push(
                <motion.div 
                    key={`ph-${side}-${node.value}`} 
                    animate={actionError?.parent === node.value && actionError?.direction === side ? { x: [-5, 5, -5, 5, 0] } : {}} 
                    className="absolute w-12 h-12 border-2 border-dashed border-emerald-500/30 rounded-full cursor-pointer hover:bg-emerald-500/20 z-20" 
                    style={{ left: node.x + (side === 'left' ? -1 : 1) * xOff - 24, top: node.y + 80 }} 
                    onClick={() => handlePlaceholderClick(node.value, side)} 
                />
            );
        }
      });
    }

    // Render Node
    elements.push(
        <motion.div 
            key={`node-${node.value}`} 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className={`absolute w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center font-bold text-white shadow-xl border-2 border-emerald-400 z-10 ${currentStep?.type === 'find' ? 'cursor-pointer hover:bg-emerald-500' : ''}`} 
            style={{ left: node.x - 28, top: node.y }} 
            onClick={() => { 
                if(currentStep.type === 'find' && node.value === currentStep.value) { 
                    setFeedback({type:'success', message:`Found ${node.value}!`}); 
                    advanceChallenge(); 
                } 
            }}
        >
            {node.value}
        </motion.div>
    );

    // Render Connections (Edges)
    [node.left, node.right].forEach((child, i) => { 
        if (child) { 
            elements.push(
                <svg key={`line-${node.value}-${i}`} className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    <line x1={node.x} y1={node.y + 28} x2={child.x} y2={child.y + 14} stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                </svg>
            ); 
            elements.push(...renderTree(child)); 
        } 
    });
    return elements;
  };

  return (
    <div className="min-h-screen pt-24 pb-32 px-6 flex flex-col items-center bg-[#020617] overflow-hidden">
      <AnimatePresence>{feedback && <FeedbackMessage {...feedback} />}</AnimatePresence>
      <div className="absolute top-1/2 left-1/2 z-50"><Confetti active={showConfetti} config={{ spread: 90, elementCount: 200 }} /></div>

      <div className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* LEFT PANEL: Status & Controls */}
        <div className="space-y-6">
          <Card className={`border-white/5 transition-all duration-500 ${moodConfig[treeMood].glow}`}>
            <div className="flex items-center gap-4">
                <span className="text-4xl">{moodConfig[treeMood].emoji}</span>
                <div>
                    <p className="text-[10px] uppercase font-black text-slate-500">Tree Condition</p>
                    <h4 className={`text-lg font-bold ${moodConfig[treeMood].color}`}>{moodConfig[treeMood].text}</h4>
                </div>
            </div>
          </Card>
          
          {mode === 'challenge' && (
            <Card className="border-cyan-500/20 bg-slate-900/50">
                <h3 className="text-lg font-bold text-cyan-400 mb-2">{currentChallenge.title}</h3>
                <p className="text-slate-300 text-sm">{isChallengeComplete ? currentChallenge.completionMessage : currentStep?.description}</p>
                {isChallengeComplete && challengeIndex < challenges.length - 1 && (
                    <Button className="mt-4" variant="secondary" onClick={() => setChallengeIndex(c => c + 1)} fullWidth>Next Challenge</Button>
                )}
            </Card>
          )}

          <Card className="bg-slate-900/50 text-center">
            {mode === 'sandbox' ? (
                <div className="space-y-4">
                    <input type="number" value={inputValue} onChange={e => setInputValue(parseInt(e.target.value) || 0)} className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 w-full text-white font-bold text-center text-lg" />
                    <Button variant="secondary" onClick={() => setRoot(prev => insertNode(inputValue, prev))} fullWidth>Plant Value</Button>
                </div>
            ) : (
                <div>
                    <p className="text-[10px] uppercase font-black text-slate-500 mb-2">Target Value</p>
                    <p className="text-5xl font-black text-white">{!isChallengeComplete && currentStep?.value}</p>
                </div>
            )}
            <div className="mt-4 space-y-2">
                <Button variant="outline" onClick={() => { setRoot(null); if (mode === 'challenge') setChallengeIndex(0); }} fullWidth>Reset Garden</Button>
                <Button variant="outline" onClick={() => navigate('/map')} fullWidth>Back to Map</Button>
            </div>
          </Card>
        </div>

        {/* CENTER: Canvas */}
        <motion.div ref={containerRef} animate={shakeTree ? { x: [-10, 10, -10, 10, 0] } : {}} className="lg:col-span-2 w-full h-[650px] relative glass bg-slate-900/20 rounded-3xl overflow-hidden border border-white/5">
          <motion.div style={{ scale, translateX: offset.x, translateY: offset.y, transformOrigin: '0 0' }} transition={{ type: 'spring', damping: 25, stiffness: 120 }} className="w-full h-full absolute">
            {root ? renderTree(root) : mode === 'challenge' && !isChallengeComplete && currentStep?.type === 'insert' ? (
                <div className="absolute w-24 h-24 border-4 border-dashed border-emerald-500/30 rounded-full cursor-pointer top-[200px] left-[500px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-emerald-500/50 font-black text-xs" onClick={() => handlePlaceholderClick(0, 'left')}>
                    PLANT ROOT
                </div>
            ) : (
                <div className="flex items-center justify-center h-full w-full text-slate-700 font-black uppercase tracking-widest">Empty Garden</div>
            )}
          </motion.div>
          <AnimatePresence>
            {mode === 'challenge' && nodeCount < 3 && !isChallengeComplete && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl text-cyan-400 text-xs font-mono text-center z-30">
                    {currentStep?.description}
                </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* RIGHT: Code / Logic */}
        <div className="h-[650px] flex flex-col">
          <Card className="flex-1 bg-slate-950/80 border-white/5 font-mono text-[11px] leading-tight overflow-hidden p-0 flex flex-col">
             <div className="bg-white/5 px-2 pt-2 border-b border-white/5 flex gap-1">
                {['logic', 'fill', 'full'].map(t => (
                  <button key={t} onClick={() => { setActiveTab(t as CodeTab); setCodeFeedback(null); }} className={`px-3 py-1.5 rounded-t-lg text-[9px] uppercase font-bold transition-all ${activeTab === t ? 'bg-slate-900 text-emerald-400 border-x border-t border-white/10' : 'text-slate-500 hover:text-slate-300'}`}>
                    {t === 'logic' ? 'Live Logic' : t === 'fill' ? 'Fill Gaps' : 'Practice'}
                  </button>
                ))}
             </div>
             
             <div className="p-4 flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto scrollbar-hide pr-1">
                  {activeTab === 'logic' ? (
                    <div className="space-y-1 text-slate-400">
                      <div className={`${inputValue === 0 ? 'text-emerald-400 bg-emerald-400/10' : ''}`}>{"Node* insert(Node* root, int val) {"}</div>
                      <div className={`pl-4 ${!root ? 'text-emerald-400 bg-emerald-400/10' : ''}`}>{"if (!root) return new Node(val);"}</div>
                      <div className={`pl-4 ${root && (mode === 'sandbox' ? inputValue : currentStep.value) < root.value ? 'text-emerald-400 bg-emerald-400/10' : ''}`}>{"if (val < root->data)"}</div>
                      <div className="pl-8">{"root->left = insert(root->left, val);"}</div>
                      <div className={`pl-4 ${root && (mode === 'sandbox' ? inputValue : currentStep.value) > root.value ? 'text-emerald-400 bg-emerald-400/10' : ''}`}>{"else if (val > root->data)"}</div>
                      <div className="pl-8">{"root->right = insert(root->right, val);"}</div>
                      <div className="pl-4">{"return root;"}</div>
                      <div>{"}"}</div>
                    </div>
                  ) : activeTab === 'fill' ? (
                    <div className="space-y-4 text-slate-300">
                      <p className="text-[10px] text-slate-500 italic">// Complete the function</p>
                      <div className="leading-relaxed">
                        {"if ("} <input value={fillGaps.b1} onChange={e => setFillGaps({...fillGaps, b1: e.target.value})} className="bg-slate-900 border-b border-emerald-500/50 w-20 outline-none" placeholder="null check" /> {") return new Node(val);"} <br/>
                        {"if (val < root->data)"} <br/>
                        {"  root->"} <input value={fillGaps.b2} onChange={e => setFillGaps({...fillGaps, b2: e.target.value})} className="bg-slate-900 border-b border-emerald-500/50 w-16 outline-none text-center" placeholder="child" /> {" = insert(root->left, val);"} <br/>
                        {"else"} <br/>
                        {"  root->"} <input value={fillGaps.b3} onChange={e => setFillGaps({...fillGaps, b3: e.target.value})} className="bg-slate-900 border-b border-emerald-500/50 w-16 outline-none text-center" placeholder="child" /> {" = insert(root->right, val);"}
                      </div>
                    </div>
                  ) : (
                    <textarea value={fullCode} onChange={e => setFullCode(e.target.value)} className="w-full h-full bg-transparent outline-none resize-none text-slate-300 placeholder:text-slate-700 min-h-[300px]" placeholder="// Type full insertion code here..." />
                  )}
                </div>

                {codeFeedback && codeFeedback.tab === activeTab && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-2 p-3 rounded-lg border text-[10px] leading-relaxed flex-shrink-0 ${codeFeedback.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
                    {codeFeedback.message}
                    {codeFeedback.type === 'error' && <div className="mt-1 text-slate-500 pt-1 border-t border-white/5">{"Tip: root->left = insert(root->left, val);"}</div>}
                  </motion.div>
                )}
             </div>

             <div className="p-3 border-t border-white/5 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="text-[9px]" onClick={() => { setFillGaps({b1:'',b2:'',b3:''}); setFullCode(''); setCodeFeedback(null); }}>Revoke Practice</Button>
                <Button variant="secondary" size="sm" className="text-[9px]" onClick={handlePracticeCheck}>Check Logic</Button>
             </div>
             
             <div className="p-3 bg-white/5 text-[10px] border-t border-white/5 flex justify-between">
                <span className="text-slate-500 uppercase font-black">Active Op: </span>
                <span className="text-white font-bold">{"insert(root, "}{mode === 'sandbox' ? (inputValue || 0) : currentStep.value}{");"}</span>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BSTLevel;