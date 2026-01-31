
import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { motion, AnimatePresence } from 'framer-motion';

// Define the shape of a practice exercise
interface PracticeExercise {
  id: string;
  title: string;
  instructions: string;
  conceptCode: (params?: any) => string[];
  initialFeedback: string;
}

const PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'loop-tracer',
    title: 'Loop Tracer: The Iteration Engine',
    instructions: 'Adjust the `start`, `end`, and `step` values, then run the loop to see the index pointer move across the array.',
    conceptCode: (params = { start: 0, end: 8, step: 1}) => [
      `for (let i = ${params.start}; i < ${params.end}; i += ${params.step}) {`,
      "  // 'i' is the current index",
      "  highlight(i); // Visualize 'i'",
      "}"
    ],
    initialFeedback: "Set your loop parameters and hit 'Next Step'!"
  },
  {
    id: 'comparison-challenge',
    title: 'Comparison Challenge: If-Statement Logic',
    instructions: 'Select two elements from the array by clicking on them. Then, predict if the condition (`valueA > valueB`) will be true or false.',
    conceptCode: (params = { valA: '?', valB: '?' }) => [
      `let valueA = ${params.valA};`,
      `let valueB = ${params.valB};`,
      "",
      `if (valueA > valueB) {`,
      "  // This block executes if true",
      "} else {",
      "  // This block executes if false",
      "}"
    ],
    initialFeedback: "Select two elements to compare."
  },
  {
    id: 'swap-master',
    title: 'Swap Master: Atomic Reordering',
    instructions: 'The fundamental building block of many sorts. Select two elements, then click "Perform Swap" to reorder them.',
    conceptCode: () => [
      "// Select two elements to enable the swap button",
      "let temp = arr[idx1];",
      "arr[idx1] = arr[idx2];",
      "arr[idx2] = temp;",
    ],
    initialFeedback: "Select two elements to swap!"
  },
  {
    id: 'conditional-swap',
    title: 'Conditional Swap: Interactive Snippet',
    instructions: 'Select two elements and an operator to build an `if` condition. Click "Simulate" to see if the elements swap based on your logic.',
    conceptCode: (params = { idx1: '?', idx2: '?', operator: '>' }) => [
      `if (arr[${params.idx1}] ${params.operator} arr[${params.idx2}]) {`,
      "  swap(arr[idx1], arr[idx2]);",
      "}"
    ],
    initialFeedback: "Select two elements and an operator, then simulate!"
  }
];

interface PracticeModeProps {
  array: number[];
  setArray: React.Dispatch<React.SetStateAction<number[]>>;
  onUpdateCode: (code: string[]) => void;
  onUpdateMessage: (message: string) => void;
  onExitPractice: () => void;
  comparing: number[];
  setComparing: React.Dispatch<React.SetStateAction<number[]>>;
  swapping: number[];
  setSwapping: React.Dispatch<React.SetStateAction<number[]>>;
}

const PracticeMode: React.FC<PracticeModeProps> = ({ 
  array, 
  setArray, 
  onUpdateCode, 
  onUpdateMessage, 
  onExitPractice,
  comparing, 
  setComparing,
  swapping, 
  setSwapping,
}) => {
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState(0);
  const currentExercise = PRACTICE_EXERCISES[currentExerciseIdx];
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

  // --- Loop Tracer State ---
  const [loopParams, setLoopParams] = useState({ start: 0, end: array.length, step: 1 });
  const [loopCurrentIndex, setLoopCurrentIndex] = useState(-1);
  const loopIntervalRef = useRef<number | null>(null);

  // --- Comparison Challenge State ---
  const [prediction, setPrediction] = useState<{ predicted: boolean | null, actual: boolean | null }>({ predicted: null, actual: null });
  
  // --- Conditional Swap State ---
  const [condSwapOperator, setCondSwapOperator] = useState<string>('>');

  // Effect to update code panel and reset exercise when exercise changes
  useEffect(() => {
    resetExerciseState();
  }, [currentExerciseIdx]);
  
  // Update code panel dynamically
  useEffect(() => {
    const params = getCodeParams();
    onUpdateCode(currentExercise.conceptCode(params));
  }, [currentExerciseIdx, selectedIndices, loopParams, condSwapOperator, array]);


  const resetExerciseState = () => {
    if (loopIntervalRef.current) clearInterval(loopIntervalRef.current);
    setSelectedIndices([]);
    setComparing([]);
    setSwapping([]);
    setLoopCurrentIndex(-1);
    setLoopParams({ start: 0, end: array.length, step: 1 });
    setPrediction({ predicted: null, actual: null });
    setCondSwapOperator('>');
    onUpdateMessage(currentExercise.initialFeedback);
  };

  const getCodeParams = () => {
    switch (currentExercise.id) {
      case 'loop-tracer':
        return loopParams;
      case 'comparison-challenge':
        return {
          valA: selectedIndices.length > 0 ? array[selectedIndices[0]] : '?',
          valB: selectedIndices.length > 1 ? array[selectedIndices[1]] : '?',
        };
      case 'conditional-swap':
        return {
          idx1: selectedIndices.length > 0 ? selectedIndices[0] : '?',
          idx2: selectedIndices.length > 1 ? selectedIndices[1] : '?',
          operator: condSwapOperator,
        };
      default:
        return {};
    }
  };

  const handleBarClick = (idx: number) => {
    let newSelected = [...selectedIndices];
    if (newSelected.includes(idx)) {
      newSelected = newSelected.filter(i => i !== idx);
    } else if (newSelected.length < 2) {
      newSelected.push(idx);
    } else { // Replace last selection
      newSelected = [newSelected[0], idx];
    }
    setSelectedIndices(newSelected);
    setComparing(newSelected);

    // Reset prediction on new selection
    if (currentExercise.id === 'comparison-challenge') {
      setPrediction({ predicted: null, actual: null });
    }
  };
  
  // --- Loop Tracer Logic ---
  const runLoopStep = (isAuto = false) => {
    let currentIndex = loopCurrentIndex;
    if (!isAuto && currentIndex === -1) {
      currentIndex = loopParams.start;
    } else {
      currentIndex += loopParams.step;
    }
    
    if (currentIndex < loopParams.end) {
      setLoopCurrentIndex(currentIndex);
      setComparing([currentIndex]);
      onUpdateMessage(`Index pointer at: ${currentIndex}`);
      return true; // Continue
    } else {
      setLoopCurrentIndex(-1);
      setComparing([]);
      onUpdateMessage("Loop finished!");
      return false; // Stop
    }
  };

  const toggleAutoLoop = () => {
    if (loopIntervalRef.current) {
      clearInterval(loopIntervalRef.current);
      loopIntervalRef.current = null;
    } else {
      setLoopCurrentIndex(-1); // Reset
      loopIntervalRef.current = window.setInterval(() => {
        const shouldContinue = runLoopStep(true);
        if (!shouldContinue && loopIntervalRef.current) {
          clearInterval(loopIntervalRef.current);
          loopIntervalRef.current = null;
        }
      }, 700);
    }
  };

  // --- Comparison Logic ---
  const handleSubmitPrediction = (predicted: boolean) => {
    if (selectedIndices.length !== 2) return;
    const [valA, valB] = [array[selectedIndices[0]], array[selectedIndices[1]]];
    const actual = valA > valB;
    setPrediction({ predicted, actual });
    onUpdateMessage(predicted === actual ? "Correct prediction!" : "Incorrect. Try again.");
  };

  // --- Swap Logic ---
  const performSwap = () => {
    if (selectedIndices.length !== 2) return;
    const [idx1, idx2] = selectedIndices;
    setSwapping([idx1, idx2]);
    setTimeout(() => {
      setArray(prev => {
        const newArr = [...prev];
        [newArr[idx1], newArr[idx2]] = [newArr[idx2], newArr[idx1]];
        return newArr;
      });
      setTimeout(() => {
        setSwapping([]);
        setSelectedIndices([]);
        setComparing([]);
      }, 400);
    }, 500);
  };
  
  // --- Conditional Swap Logic ---
  const simulateConditionalSwap = () => {
    if (selectedIndices.length !== 2) return;
    const [idx1, idx2] = selectedIndices;
    const val1 = array[idx1], val2 = array[idx2];
    let conditionMet = false;
    switch (condSwapOperator) {
      case '>': conditionMet = val1 > val2; break;
      case '<': conditionMet = val1 < val2; break;
      case '===': conditionMet = val1 === val2; break;
      case '!==': conditionMet = val1 !== val2; break;
    }
    
    if (conditionMet) {
      onUpdateMessage(`Condition (${val1} ${condSwapOperator} ${val2}) is TRUE. Swapping.`);
      performSwap();
    } else {
      onUpdateMessage(`Condition (${val1} ${condSwapOperator} ${val2}) is FALSE. No swap.`);
      setSelectedIndices([]);
      setComparing([]);
    }
  };

  const renderExerciseControls = () => {
    switch (currentExercise.id) {
      case 'loop-tracer':
        return (
          <div className="flex flex-col items-center mb-8">
            <div className="flex gap-4 mb-4 items-center flex-wrap justify-center">
              <label className="text-sm text-slate-400">Start:</label>
              <input type="number" value={loopParams.start} onChange={e => setLoopParams(p => ({...p, start: parseInt(e.target.value) || 0}))} className="w-16 p-2 bg-slate-800 rounded-lg text-white text-center font-mono" />
              <label className="text-sm text-slate-400">End:</label>
              <input type="number" value={loopParams.end} onChange={e => setLoopParams(p => ({...p, end: parseInt(e.target.value) || 0}))} className="w-16 p-2 bg-slate-800 rounded-lg text-white text-center font-mono" />
              <label className="text-sm text-slate-400">Step:</label>
              <input type="number" value={loopParams.step} onChange={e => setLoopParams(p => ({...p, step: parseInt(e.target.value) || 1}))} className="w-16 p-2 bg-slate-800 rounded-lg text-white text-center font-mono" />
            </div>
            <div className="flex gap-4">
              <Button onClick={() => runLoopStep()}>Next Step</Button>
              <Button onClick={toggleAutoLoop} variant={loopIntervalRef.current ? 'danger' : 'primary'}>
                {loopIntervalRef.current ? 'Stop' : 'Run Auto'}
              </Button>
            </div>
          </div>
        );
      case 'comparison-challenge':
        return (
            <div className="flex flex-col items-center mb-4">
                {selectedIndices.length === 2 && (
                    <div className="flex flex-col items-center">
                        <p className="text-lg text-indigo-300 mb-4 text-center">Will <code className="font-mono text-cyan-400">{array[selectedIndices[0]]} &gt; {array[selectedIndices[1]]}</code> be true?</p>
                        <div className="flex gap-4">
                            <Button variant={prediction.predicted === true ? 'primary' : 'outline'} onClick={() => handleSubmitPrediction(true)}>True</Button>
                            <Button variant={prediction.predicted === false ? 'danger' : 'outline'} onClick={() => handleSubmitPrediction(false)}>False</Button>
                        </div>
                        {prediction.actual !== null && (
                            <p className={`mt-4 font-bold ${prediction.actual === prediction.predicted ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {prediction.actual === prediction.predicted ? 'Correct!' : 'Incorrect!'}
                            </p>
                        )}
                    </div>
                )}
            </div>
        );
      case 'swap-master':
        return (
            <div className="mb-4">
                <Button onClick={performSwap} disabled={selectedIndices.length !== 2}>Perform Swap</Button>
            </div>
        );
      case 'conditional-swap':
        return (
          <div className="flex flex-col items-center mb-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <select 
                value={condSwapOperator} 
                onChange={e => setCondSwapOperator(e.target.value)}
                className="p-2 bg-slate-800 rounded-lg text-white font-mono"
              >
                <option value=">">&gt;</option>
                <option value="<">&lt;</option>
                <option value="===">===</option>
                <option value="!==">!==</option>
              </select>
              <Button onClick={simulateConditionalSwap} disabled={selectedIndices.length !== 2}>Simulate</Button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex flex-col items-center w-full h-full p-8">
      <h3 className="text-3xl font-outfit font-black text-white mb-6">
        <span className="text-cyan-400 mr-2">EXERCISE {currentExerciseIdx + 1}:</span> {currentExercise.title}
      </h3>
      <p className="text-slate-400 text-center max-w-3xl mb-10">{currentExercise.instructions}</p>

      <div className="w-full flex-grow flex flex-col items-center justify-center bg-slate-900/40 border-white/5 rounded-[40px] mb-8">
        <div className="p-4">{renderExerciseControls()}</div>
        <div className="flex-grow w-full flex items-end justify-center gap-2 sm:gap-4 p-8 sm:p-12 relative">
          <AnimatePresence>
            {array.map((val, idx) => {
                const height = (val / 100) * 80;
                const isComparing = comparing.includes(idx);
                const isSwapping = swapping.includes(idx);

                return (
                    <motion.div
                        layout key={`${idx}-${val}`}
                        onClick={() => handleBarClick(idx)}
                        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                        className={`relative flex-1 min-w-[20px] max-w-[60px] rounded-t-xl flex flex-col justify-end items-center pb-2 cursor-pointer transition-colors duration-300
                            ${isSwapping ? 'bg-rose-500' : isComparing ? 'bg-indigo-500' : 'bg-slate-700 hover:bg-slate-600'}`
                        }
                        style={{ height: `${height}%` }}
                    >
                        <span className="font-mono font-bold text-xs sm:text-sm text-white/80 mb-2">{val}</span>
                        <span className="absolute -bottom-8 font-mono text-[10px] text-slate-600">{idx}</span>
                    </motion.div>
                );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-4">
        <Button 
          variant="outline" 
          onClick={() => setCurrentExerciseIdx(prev => Math.max(0, prev - 1))} 
          disabled={currentExerciseIdx === 0}
        >Previous</Button>
        <Button 
          variant="primary" 
          onClick={() => currentExerciseIdx < PRACTICE_EXERCISES.length - 1 ? setCurrentExerciseIdx(prev => prev + 1) : onExitPractice()}
        >{currentExerciseIdx < PRACTICE_EXERCISES.length - 1 ? 'Next Exercise' : 'Module Complete!'}</Button>
        <Button variant="danger" onClick={onExitPractice}>Exit Practice</Button>
      </div>
    </div>
  );
};

export default PracticeMode;
