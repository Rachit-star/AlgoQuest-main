import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import PracticeMode from '../components/PracticeMode';
import { MissionBrief } from '../components/MissionBrief';
import { useProgress } from '../hooks/useProgress';

type SortType = 'Bubble' | 'Selection' | 'Insertion';
type Mode = 'Auto' | 'DIY' | 'Practice' | 'Learn';

interface AlgoData {
  title: string;
  problemTitle: string;
  problemStatement: string;
  conceptHook: string;
  description: string;
  code: string[];
  humanCode: string[]; 
  explanations: string[];
  timeComplexity: string;
  complexityPlain: string;
  whyThisWorks: string;
  whenToUse: string;
  realWorldExample: string;
}

interface LearningQuestion {
  level: number;
  title: string;
  question: string;
  hint?: string;
  answer: string;
  type: 'concept' | 'trace' | 'code' | 'implement' | 'break' | 'optimize';
  initialCode?: string;
  testCases?: Array<{input: number[], expected: number[], description: string}>;
  challengeMode?: 'timed' | 'minimal-swaps' | 'edge-cases';
}

const LEARNING_QUESTIONS: Record<SortType, LearningQuestion[]> = {
  Bubble: [
    {
      level: 1,
      title: "Discover the Problem",
      question: "🎮 CHALLENGE: You're a librarian. Books arrived in random order: [75cm, 32cm, 89cm, 45cm]\n\nWithout looking at the code, how would YOU organize them if you could only:\n• Look at two adjacent books at a time\n• Swap them if they're in wrong order\n\nDescribe your strategy step-by-step.",
      hint: "Start from the beginning. Compare first two books. What would you do if the left one is taller?",
      answer: "1. Compare 75 and 32 → swap them (32, 75, 89, 45)\n2. Compare 75 and 89 → keep as is\n3. Compare 89 and 45 → swap them (32, 75, 45, 89)\n4. Repeat from start until no swaps needed!\n\n🎯 You just invented Bubble Sort!",
      type: "concept"
    },
    {
      level: 2,
      title: "Understanding WHY It Works",
      question: "After one complete pass through [32, 75, 89, 45], what's guaranteed to be true?\n\nA) The smallest element is at the start\nB) The largest element is at the end\nC) The array is fully sorted\nD) Nothing is guaranteed",
      hint: "Think about what happens to the LARGEST element as it compares with each neighbor...",
      answer: "B) The largest element is at the end ✅\n\n💡 KEY INSIGHT: Each pass 'bubbles' the heaviest element to its final position, like a bubble rising to the surface! This is why it's called Bubble Sort.\n\nAfter pass 1: Largest is placed\nAfter pass 2: 2nd largest is placed\nAnd so on...",
      type: "concept"
    },
    {
      level: 3,
      title: "Write Your First Code",
      question: "Complete this function to swap two books if they're in wrong order:\n\n```javascript\nfunction compareAndSwap(books, i) {\n  // Compare books[i] with books[i+1]\n  // If left book is taller than right book, swap them\n  \n  // YOUR CODE HERE\n  \n}\n```",
      initialCode: `function compareAndSwap(books, i) {\n  // Compare books[i] with books[i+1]\n  // If left book is taller than right book, swap them\n  \n  \n}`,
      testCases: [
        { input: [75, 32, 89, 45], expected: [32, 75, 89, 45], description: "First comparison: 75 > 32, should swap" },
        { input: [32, 75, 89, 45], expected: [32, 75, 89, 45], description: "Second comparison: 75 < 89, no swap" }
      ],
      hint: "Use array destructuring: [books[i], books[i+1]] = [books[i+1], books[i]]",
      answer: `function compareAndSwap(books, i) {\n  if (books[i] > books[i + 1]) {\n    [books[i], books[i + 1]] = [books[i + 1], books[i]];\n  }\n  return books;\n}`,
      type: "code"
    },
    {
      level: 4,
      title: "Build the Complete Algorithm",
      question: "🏗️ Now build the FULL bubble sort! Make it do multiple passes until everything is sorted.\n\nYour function should:\n1. Keep doing passes through the array\n2. Each pass compares all adjacent pairs\n3. Stop when no swaps are needed",
      initialCode: `function bubbleSort(arr) {\n  // Hint: Use a do-while loop or a flag to track if swaps happened\n  \n  \n  \n  \n  return arr;\n}`,
      testCases: [
        { input: [5, 2, 8, 1, 9], expected: [1, 2, 5, 8, 9], description: "Random array" },
        { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5], description: "Already sorted" },
        { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5], description: "Reverse sorted (worst case)" },
        { input: [3], expected: [3], description: "Single element" },
        { input: [], expected: [], description: "Empty array" }
      ],
      hint: "Think about nested loops: outer loop for passes, inner loop for comparisons",
      answer: `function bubbleSort(arr) {\n  let swapped;\n  do {\n    swapped = false;\n    for (let i = 0; i < arr.length - 1; i++) {\n      if (arr[i] > arr[i + 1]) {\n        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];\n        swapped = true;\n      }\n    }\n  } while (swapped);\n  return arr;\n}`,
      type: "implement"
    },
    {
      level: 5,
      title: "🎯 OPTIMIZATION CHALLENGE",
      question: "Your bubble sort works, but it can be FASTER!\n\nNotice: After each pass, the last element is guaranteed sorted. Can you optimize your code to skip checking already-sorted elements?\n\n⏱️ TIMED CHALLENGE: Optimize in under 3 minutes!",
      initialCode: `function bubbleSortOptimized(arr) {\n  // Make it faster by reducing unnecessary comparisons!\n  // Hint: After pass i, the last i elements are sorted\n  \n  \n  \n  return arr;\n}`,
      testCases: [
        { input: [64, 34, 25, 12, 22, 11, 90], expected: [11, 12, 22, 25, 34, 64, 90], description: "Should take fewer comparisons" }
      ],
      challengeMode: "timed",
      hint: "Use arr.length - i - 1 in your inner loop limit",
      answer: `function bubbleSortOptimized(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    let swapped = false;\n    for (let j = 0; j < arr.length - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n        swapped = true;\n      }\n    }\n    if (!swapped) break; // Early exit if already sorted!\n  }\n  return arr;\n}\n\n// 🎉 This reduces time complexity from O(n²) to O(n) for nearly-sorted arrays!`,
      type: "optimize"
    }
  ],
  Selection: [
    {
      level: 1,
      title: "The Talent Show Problem",
      question: "🎭 SCENARIO: You're judging a talent show with scores [85, 92, 78, 88, 95]. You need to award medals (1st, 2nd, 3rd place).\n\nYou can only remember ONE 'current best' performer at a time.\n\nHow would you find the WINNER without writing any code?",
      hint: "Start by assuming the first person is the best. Then check everyone else...",
      answer: "1. Start: Assume 85 is the best\n2. Check 92 → It's better! New best = 92\n3. Check 78 → Nope, 92 is still best\n4. Check 88 → Nope, 92 is still best  \n5. Check 95 → It's better! Winner = 95\n\n🎯 You just invented Selection Sort! Find the absolute best, place it correctly, repeat.",
      type: "concept"
    },
    {
      level: 2,
      title: "Why Selection Sort is PREDICTABLE",
      question: "Unlike Bubble Sort, Selection Sort does the SAME amount of work whether the array is sorted or random. Why?\n\nThink about what the algorithm HAS to do to be certain it found the minimum...",
      hint: "To be absolutely sure something is the minimum, you must...",
      answer: "✅ You MUST check EVERY remaining element!\n\n💡 KEY INSIGHT: Selection sort always makes n² comparisons because:\n- To find minimum of n elements: check all n\n- To find minimum of (n-1) elements: check all (n-1)\n- And so on...\n\nThis makes it PREDICTABLE but slower for nearly-sorted data (unlike bubble sort which can exit early).",
      type: "concept"
    },
    {
      level: 3,
      title: "Find the Minimum",
      question: "Write a function that finds the INDEX of the smallest element in an array starting from position 'start':\n\n```javascript\nfunction findMinIndex(arr, start) {\n  // Return the index of the smallest element from arr[start] onwards\n  \n}\n```",
      initialCode: `function findMinIndex(arr, start) {\n  // Return the index of the smallest element from arr[start] onwards\n  \n  \n  \n}`,
      testCases: [
        { input: [64, 25, 12, 22, 11], expected: [4], description: "Start=0, minimum 11 is at index 4" },
        { input: [64, 25, 12, 22, 11], expected: [2], description: "Start=1, minimum 12 is at index 2" }
      ],
      hint: "Track the minIndex, then compare each element with arr[minIndex]",
      answer: `function findMinIndex(arr, start) {\n  let minIndex = start;\n  for (let i = start + 1; i < arr.length; i++) {\n    if (arr[i] < arr[minIndex]) {\n      minIndex = i;\n    }\n  }\n  return minIndex;\n}`,
      type: "code"
    },
    {
      level: 4,
      title: "Complete Selection Sort",
      question: "🏆 Combine everything! Build the full selection sort algorithm.\n\nFor each position:\n1. Find the minimum in the remaining unsorted part\n2. Swap it to the current position\n3. Move to next position",
      initialCode: `function selectionSort(arr) {\n  // Loop through each position\n  // Find minimum in remaining array\n  // Swap it to current position\n  \n  \n  \n  return arr;\n}`,
      testCases: [
        { input: [64, 25, 12, 22, 11], expected: [11, 12, 22, 25, 64], description: "Random array" },
        { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5], description: "Reverse sorted" },
        { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5], description: "Already sorted (still takes same time!)" }
      ],
      hint: "Use two nested loops: outer for position, inner to find minimum",
      answer: `function selectionSort(arr) {\n  for (let i = 0; i < arr.length - 1; i++) {\n    let minIndex = i;\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[j] < arr[minIndex]) {\n        minIndex = j;\n      }\n    }\n    if (minIndex !== i) {\n      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];\n    }\n  }\n  return arr;\n}`,
      type: "implement"
    },
    {
      level: 5,
      title: "🎮 MINIMAL SWAPS CHALLENGE",
      question: "Selection Sort's SUPERPOWER: It makes the MINIMUM number of swaps possible (at most n swaps)!\n\nCan you modify your code to COUNT the swaps and prove it never exceeds the array length?",
      initialCode: `function selectionSortWithStats(arr) {\n  let swaps = 0;\n  let comparisons = 0;\n  \n  // Add your selection sort code here\n  // Track swaps and comparisons\n  \n  \n  return { sorted: arr, swaps, comparisons };\n}`,
      testCases: [
        { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5], description: "Worst case: should make exactly 4 swaps for 5 elements" }
      ],
      challengeMode: "minimal-swaps",
      hint: "Increment swaps counter only when minIndex !== i",
      answer: `function selectionSortWithStats(arr) {\n  let swaps = 0;\n  let comparisons = 0;\n  \n  for (let i = 0; i < arr.length - 1; i++) {\n    let minIndex = i;\n    for (let j = i + 1; j < arr.length; j++) {\n      comparisons++;\n      if (arr[j] < arr[minIndex]) {\n        minIndex = j;\n      }\n    }\n    if (minIndex !== i) {\n      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];\n      swaps++;\n    }\n  }\n  \n  console.log(\`Swaps: \${swaps} (max possible: \${arr.length})\`);\n  console.log(\`Comparisons: \${comparisons}\`);\n  return { sorted: arr, swaps, comparisons };\n}\n\n// 💡 Selection sort NEVER makes more than n swaps, making it great when swaps are expensive!`,
      type: "optimize"
    }
  ],
  Insertion: [
    {
      level: 1,
      title: "The Card Game Discovery",
      question: "🃏 REAL SCENARIO: You're playing cards. Your hand is [4, 7] (sorted). A new card '2' arrives.\n\nHow do you insert it to keep your hand sorted? Describe the physical steps.",
      hint: "You can't just place it anywhere. You need to make room...",
      answer: "1. Compare 2 with 7 → 2 is smaller, so 7 needs to move\n2. Slide 7 one position to the right → [4, _, 7]\n3. Compare 2 with 4 → 2 is smaller, so 4 needs to move  \n4. Slide 4 one position to the right → [_, 4, 7]\n5. Place 2 in the empty spot → [2, 4, 7]\n\n🎯 You invented Insertion Sort! Build the sorted section one element at a time.",
      type: "concept"
    },
    {
      level: 2,
      title: "Why Insertion Sort is ADAPTIVE",
      question: "Insertion Sort has a SECRET POWER: It's INCREDIBLY fast on nearly-sorted data!\n\nIf you have [1, 2, 3, 5, 4], it only needs to move the '4' once.\nBut [5, 4, 3, 2, 1] requires many moves.\n\nWhy does it adapt to the input like this?",
      hint: "Think about what happens when an element is already in the right position...",
      answer: "✅ It STOPS searching once it finds the right spot!\n\n💡 KEY INSIGHT:\n- Nearly sorted: Few elements need moving → O(n) time\n- Random/reverse: Every element needs shifting → O(n²) time\n\nThis makes insertion sort PERFECT for:\n✓ Adding items to an already sorted list\n✓ Sorting small arrays (< 10 elements)\n✓ Real-time data streams\n\nIt's like tidying a mostly-clean room vs a completely messy one!",
      type: "concept"
    },
    {
      level: 3,
      title: "The Insertion Logic",
      question: "Write a function that inserts ONE element into its correct position in an already-sorted part:\n\n```javascript\nfunction insertElement(arr, position) {\n  // arr[0...position-1] is already sorted\n  // Insert arr[position] into its correct spot\n  \n}\n```",
      initialCode: `function insertElement(arr, position) {\n  // arr[0...position-1] is already sorted\n  // Insert arr[position] into its correct spot\n  \n  \n  \n}`,
      testCases: [
        { input: [1, 3, 5, 2], expected: [1, 2, 3, 5], description: "Position=3: Insert 2 into sorted [1,3,5]" },
        { input: [2, 4, 6, 1], expected: [1, 2, 4, 6], description: "Position=3: Insert 1 at beginning" }
      ],
      hint: "Start from 'position' and keep swapping left while element is smaller than its predecessor",
      answer: `function insertElement(arr, position) {\n  let current = position;\n  while (current > 0 && arr[current] < arr[current - 1]) {\n    [arr[current], arr[current - 1]] = [arr[current - 1], arr[current]];\n    current--;\n  }\n  return arr;\n}`,
      type: "code"
    },
    {
      level: 4,
      title: "Build Insertion Sort",
      question: "🎴 Create the complete algorithm! Remember:\n- Start with position 1 (element 0 is already 'sorted')\n- For each position, insert that element into the sorted section\n- The sorted section grows by 1 each time",
      initialCode: `function insertionSort(arr) {\n  // Loop from position 1 to end\n  // For each position, insert it into sorted section\n  \n  \n  \n  return arr;\n}`,
      testCases: [
        { input: [5, 2, 8, 1, 9], expected: [1, 2, 5, 8, 9], description: "Random array" },
        { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5], description: "Already sorted (best case - very fast!)" },
        { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5], description: "Reverse sorted (worst case)" }
      ],
      hint: "Use your insertElement logic from level 3 inside a loop",
      answer: `function insertionSort(arr) {\n  for (let i = 1; i < arr.length; i++) {\n    let j = i;\n    while (j > 0 && arr[j] < arr[j - 1]) {\n      [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];\n      j--;\n    }\n  }\n  return arr;\n}`,
      type: "implement"
    },
    {
      level: 5,
      title: "⚡ PERFORMANCE OPTIMIZATION",
      question: "Your insertion sort WORKS but does too many swaps! Instead of swapping repeatedly, you can:\n1. Save the element to insert in a variable\n2. SHIFT elements right (instead of swapping)\n3. Place the saved element in its final position\n\nThis is 3x faster! Can you implement it?",
      initialCode: `function insertionSortOptimized(arr) {\n  // Use the shift-and-insert technique\n  // Hint: Save arr[i] in 'key', shift elements, insert key\n  \n  \n  \n  return arr;\n}`,
      testCases: [
        { input: [12, 11, 13, 5, 6], expected: [5, 6, 11, 12, 13], description: "Should use fewer operations" }
      ],
      challengeMode: "timed",
      hint: "let key = arr[i]; then shift arr[j+1] = arr[j] in a loop; finally arr[j+1] = key",
      answer: `function insertionSortOptimized(arr) {\n  for (let i = 1; i < arr.length; i++) {\n    let key = arr[i];\n    let j = i - 1;\n    \n    // Shift elements instead of swapping\n    while (j >= 0 && arr[j] > key) {\n      arr[j + 1] = arr[j];\n      j--;\n    }\n    \n    // Insert the key in its correct position\n    arr[j + 1] = key;\n  }\n  return arr;\n}\n\n// 🚀 This reduces memory operations significantly!\n// Swapping: 3 operations per comparison\n// Shifting: 1 operation per comparison`,
      type: "optimize"
    }
  ]
};

const ALGO_DATA: Record<SortType, AlgoData> = {
  Bubble: {
    title: "Bubble Sort",
    problemTitle: "The Library Stack Crisis",
    problemStatement: "A librarian dropped a stack of books and they're scattered randomly. You can only compare two adjacent books at a time and swap them if needed. How would you efficiently organize the entire stack back in order?",
    conceptHook: "🫧 The Bubble Effect: Heavy items naturally 'bubble up' to their correct position through simple neighbor comparisons. No complex planning needed - just local decisions that create global order.",
    whyThisWorks: "Each pass through the array guarantees that the largest unsorted element 'bubbles' to its final position. After n passes, you have n elements in their correct places. It's beautiful because comparing only adjacent elements is enough to sort the entire array!",
    whenToUse: "• Educational purposes (easiest to understand)\n• Nearly sorted data (with optimization)\n• When code simplicity matters more than speed\n• Small arrays (<10 elements)",
    realWorldExample: "Like organizing a line of people by height where each person can only compare with their immediate neighbor. Eventually, the tallest person will bubble to the end!",
    description: "The simplest sorting method that teaches fundamental comparison logic. Perfect for understanding how small, local decisions can create organized systems.",
    timeComplexity: "O(n²)",
    complexityPlain: "⏰ With 10 items: ~100 comparisons worst case, but can be as fast as 10 comparisons if already sorted (with optimization)!",
    code: [
      "for (let i = 0; i < array.length; i++) {",
      "  for (let j = 0; j < array.length - i - 1; j++) {",
      "    if (arr[j] > arr[j+1]) {",
      "      swap(arr[j], arr[j+1]);",
      "    }",
      "  }",
      "}"
    ],
    humanCode: [
      "🔄 For each position from right to left:",
      "  👀 Walk through unsorted books, checking neighbors",
      "  📚 Is this book bigger than the next one?",
      "  ✨ Yes! Swap them (bigger book 'bubbles' right)",
      "  ➡️ No? Keep walking to the next pair",
      "  🎯 Reached the end - biggest book is now in place!",
      "  🔄 Repeat for remaining unsorted books"
    ],
    explanations: [
      "🚀 Starting a new sorting round. We'll repeat this process to let each element 'bubble' to its correct position.",
      "👀 Scanning adjacent pairs like a careful librarian, checking if books are in the wrong order.",
      "🤔 Comparing neighbors: The beauty of bubble sort is its simplicity - we only need to understand two elements at a time.",
      "⚡ Out of order detected! This is why bubble sort works - by fixing small local problems, we solve the global sorting challenge.",
      "🔄 Swapping complete. Notice how the larger element is now one step closer to its final home.",
      "➡️ Moving to the next pair. Each comparison is a small but important step toward perfect order.",
      "🎯 Round complete! The largest remaining element has 'bubbled up' to its correct position. This is the key insight of bubble sort."
    ]
  },
  Selection: {
    title: "Selection Sort",
    problemTitle: "The Talent Scout Challenge",
    problemStatement: "You're a talent scout at a chaotic audition with 100 performers. You need to find the absolute best performer first, then the second best, and so on. You can watch anyone, but you can only remember one 'current best' at a time. How do you efficiently rank everyone?",
    conceptHook: "🎯 The Focused Search: Instead of getting overwhelmed by chaos, you focus on finding just ONE perfect choice at a time. Master the art of systematic selection.",
    whyThisWorks: "By always finding the absolute minimum (or maximum), you're guaranteed to place elements in perfect order. It's like picking the best player for each position on a sports team - methodical and certain.",
    whenToUse: "• When swaps are expensive (e.g., large objects)\n• When you need predictable performance\n• When memory writes should be minimized\n• Small arrays where O(n²) is acceptable",
    realWorldExample: "Like a tournament where you always find the best remaining player for each position. Or organizing files by finding the oldest one repeatedly.",
    description: "A methodical approach that finds the absolute minimum (or maximum) element and places it in the correct position, one by one.",
    timeComplexity: "O(n²)",
    complexityPlain: "⏰ With 10 items: Always ~45 comparisons, whether sorted or not. PREDICTABLE but can't optimize for sorted data.",
    code: [
      "for (let i = 0; i < array.length; i++) {",
      "  let min = i;",
      "  for (let j = i+1; j < array.length; j++) {",
      "    if (arr[j] < arr[min]) min = j;",
      "  }",
      "  if (min != i) swap(arr[i], arr[min]);",
      "}"
    ],
    humanCode: [
      "🎯 For each position that needs filling:",
      "  🤔 Start by assuming first performer is the best",
      "  👁️ Scout through all remaining performers:",
      "  🌟 Found someone better? Remember them as new 'best'!",
      "  ✅ Finished scouting - found the absolute best",
      "  🔄 Bring the winner to their rightful position",
      "  🏆 Position filled! Move to find next best performer"
    ],
    explanations: [
      "🎯 We need to fill this position with the absolute best choice. Selection sort's power is in its systematic approach.",
      "📝 Starting our talent search with the first candidate. This 'assume and verify' approach is key to selection sort's efficiency.",
      "👁️ Methodically evaluating each candidate. Unlike bubble sort, we're not making immediate swaps - we're being strategic.",
      "🎆 Found a better candidate! Selection sort's intelligence: we remember the best choice while continuing our search.",
      "✅ Search complete! We've found the absolute best choice through systematic evaluation - no guessing involved.",
      "🔄 Placing our chosen candidate in the perfect spot. This is selection sort's moment of decisive action.",
      "🏆 Position locked and loaded! One less element to worry about. Selection sort methodically builds perfection."
    ]
  },
  Insertion: {
    title: "Insertion Sort",
    problemTitle: "The Card Master's Secret",
    problemStatement: "You're playing cards and receiving them one by one. As each new card arrives, you need to slide it into the perfect spot among the cards you're already holding. What's the most efficient way to maintain a perfectly sorted hand?",
    conceptHook: "🃏 The Growing Perfection: Build your sorted collection incrementally. Each new item finds its perfect home in the already-organized section. It's like maintaining order as you go!",
    whyThisWorks: "By keeping a sorted section and inserting new elements one at a time, we mimic how humans naturally sort. When data is nearly sorted, we barely need to move anything - making it lightning fast!",
    whenToUse: "• Nearly sorted data (BLAZINGLY fast!)\n• Small arrays (<10 elements)\n• Online/streaming data (sort as it arrives)\n• When simplicity + adaptability matter",
    realWorldExample: "Exactly how you sort playing cards! Or adding a new contact to a phone in alphabetical order - you find where it fits and insert it there.",
    description: "The most natural sorting method - it mimics how humans intuitively sort. Builds the final result one element at a time by inserting each new element into its correct position.",
    timeComplexity: "O(n²) worst, O(n) best",
    complexityPlain: "⏰ ADAPTIVE! Nearly sorted data: ~n comparisons. Random data: ~n²/2 comparisons. Best of both worlds!",
    code: [
      "for (let i = 1; i < array.length; i++) {", 
      "  let j = i;",                                     
      "  while (j > 0 && array[j-1] > array[j]) {", 
      "    swap(array[j-1], array[j]);",           
      "    j--;",                                  
      "  }",
      "}"
    ],
    humanCode: [
      "🃏 Pick up the next card from the deck",
      "  👀 Look at your sorted hand from right to left",
      "  🤔 Is the card to the left bigger than the new card?",
      "  ➡️ Yes! Slide the bigger card right to make space",
      "  ⬅️ Keep sliding left until you find the perfect spot",
      "  🎯 Perfect! The new card fits right here",
      "  ✨ Your sorted hand just grew by one card!"
    ],
    explanations: [
      "🃏 Time for a new card! Insertion sort mirrors how we naturally organize - adding one item at a time to an already sorted collection.",
      "👀 Searching backwards through our perfectly organized hand. This reverse search is insertion sort's signature move.",
      "🤔 Checking placement: The question is simple - does this card belong before or after the current position?",
      "➡️ Making room! By sliding larger cards right, we maintain perfect order while finding the exact spot for our new card.",
      "⬅️ Continuing our search leftward. Insertion sort's elegance: each step maintains the sorted property.",
      "🎯 Perfect fit found! The card has found its destined position in the ordered sequence.",
      "✨ Sorted section expanded! Like a growing zone of perfection, our organized area increases by one element."
    ]
  }
};

const Level: React.FC = () => {
  const [array, setArray] = useState<number[]>([75, 32, 89, 45, 23, 67, 91, 56]);
  const [sortType, setSortType] = useState<SortType>('Bubble');
  const [mode, setMode] = useState<Mode>('Learn'); // Start with Learn mode
  const [codeMode, setCodeMode] = useState<'JS' | 'HUMAN'>('HUMAN');
  const [showBrief, setShowBrief] = useState(false);
  
  // Enhanced Learning State
  const [learningLevel, setLearningLevel] = useState(1);
  const [userCode, setUserCode] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [codeError, setCodeError] = useState('');
  const [codeOutput, setCodeOutput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCodeRunning, setIsCodeRunning] = useState(false);
  const [testResults, setTestResults] = useState<Array<{passed: boolean, message: string}>>([]);
  const [completedLevels, setCompletedLevels] = useState<{[key: string]: number}>({});
  const [showMissionForSort, setShowMissionForSort] = useState<{[key: string]: boolean}>({});
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [challengeTimer, setChallengeTimer] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const { addXP } = useProgress();

  // Visualization State
  const [currentLine, setCurrentLine] = useState<number>(-1);
  const [comparing, setComparing] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [state, setState] = useState({ i: 0, j: 0, minIdx: 0, done: false });
  const [msg, setMsg] = useState("System ready. Let's learn by doing!");

  // Practice & DIY
  const [isPausedForPrediction, setIsPausedForPrediction] = useState(false);
  const stepsSincePredictionRef = useRef(0);
  const predictionCooldownRef = useRef(false);
  const [practiceCode, setPracticeCode] = useState<string[]>([]);
  const [practiceMessage, setPracticeMessage] = useState<string>('');
  const [diySelected, setDiySelected] = useState<number[]>([]);
  const [diyError, setDiyError] = useState<string | null>(null);

  const navigate = useNavigate();
  const stepTimeout = useRef<number | null>(null);
  const isSwappingRef = useRef(false);

  // Initialize with first question's code
  useEffect(() => {
    const question = getCurrentQuestion();
    if (question?.initialCode && mode === 'Learn') {
      setUserCode(question.initialCode);
    }
  }, [learningLevel, sortType, mode]);

  // Challenge timer
  useEffect(() => {
    const question = getCurrentQuestion();
    if (question?.challengeMode === 'timed' && mode === 'Learn' && learningLevel === 5) {
      setChallengeTimer(180); // 3 minutes
      timerRef.current = setInterval(() => {
        setChallengeTimer(prev => {
          if (prev === null || prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [learningLevel, mode, sortType]);

  const reset = () => {
    const newArr = sortType === 'Bubble' 
      ? [75, 32, 89, 45, 23, 67, 91, 56]
      : sortType === 'Selection'
      ? [85, 92, 78, 88, 79, 95, 83, 90]
      : [4, 7, 2, 9, 1, 8, 5, 3];
      
    setArray(newArr);
    setCurrentLine(-1);
    setComparing([]);
    setSortedIndices([]);
    setSwapping([]);
    setState({ i: 0, j: 0, minIdx: 0, done: false });
    setIsPlaying(false);
    setMsg("System reset. Ready for a new challenge!");
    setDiySelected([]);
    setDiyError(null);
    setPracticeCode([]);
    setPracticeMessage('');
    stepsSincePredictionRef.current = 0;
    predictionCooldownRef.current = false;
    
    if (mode === 'Learn') {
      setShowBrief(false);
    }
    setShowAnswer(false);
    setUserAnswer('');
    setCodeOutput('');
    setCodeError('');
    setShowHint(false);
    setTestResults([]);
  };

  useEffect(() => { 
    reset();
    if (!showMissionForSort[sortType] && mode !== 'Practice') {
      setShowBrief(true);
      setShowMissionForSort(prev => ({ ...prev, [sortType]: true }));
    }
  }, [sortType, mode]);

  const getCurrentQuestion = () => {
    const questions = LEARNING_QUESTIONS[sortType];
    return questions.find(q => q.level === learningLevel);
  };

  // REAL CODE EXECUTION ENGINE
  const runUserCode = async () => {
    const question = getCurrentQuestion();
    if (!question) return;
    
    setIsCodeRunning(true);
    setCodeError('');
    setCodeOutput('');
    setTestResults([]);
    
    try {
      // Create a safe execution environment
      const userFunction = new Function('return ' + userCode)();
      
      if (typeof userFunction !== 'function') {
        throw new Error('Your code must define a function');
      }

      // Run test cases
      const results: Array<{passed: boolean, message: string}> = [];
      let allPassed = true;

      if (question.testCases) {
        for (const testCase of question.testCases) {
          try {
            const inputCopy = [...testCase.input];
            const result = userFunction(inputCopy);
            const resultArray = Array.isArray(result) ? result : inputCopy;
            
            const passed = JSON.stringify(resultArray) === JSON.stringify(testCase.expected);
            
            results.push({
              passed,
              message: `${testCase.description}\nInput: [${testCase.input.join(', ')}]\nExpected: [${testCase.expected.join(', ')}]\nGot: [${resultArray.join(', ')}]`
            });
            
            if (!passed) allPassed = false;
          } catch (error: any) {
            results.push({
              passed: false,
              message: `${testCase.description}\nError: ${error.message}`
            });
            allPassed = false;
          }
        }
      }

      setTestResults(results);

      if (allPassed) {
        const xpEarned = learningLevel * 100;
        addXP(xpEarned);
        setTotalXP(prev => prev + xpEarned);
        setStreak(prev => prev + 1);
        
        // Award badges
        if (learningLevel === 5 && question.challengeMode === 'timed' && challengeTimer && challengeTimer > 120) {
          setEarnedBadges(prev => [...prev, '⚡ Speed Demon']);
        }
        if (streak >= 3) {
          setEarnedBadges(prev => [...prev, '🔥 On Fire']);
        }
        
        setCodeOutput(`✅ ALL TESTS PASSED! +${xpEarned} XP\n\n${results.map(r => '✅ ' + r.message.split('\n')[0]).join('\n')}`);
        
        // Auto-advance after success
        if (learningLevel < 5) {
          setTimeout(() => {
            setLearningLevel(prev => prev + 1);
            setUserCode(getCurrentQuestion()?.initialCode || '');
            setCodeOutput('');
            setTestResults([]);
            setShowAnswer(false);
            setShowHint(false);
          }, 3000);
        } else {
          setCompletedLevels(prev => ({ ...prev, [sortType]: 5 }));
        }
      } else {
        setCodeOutput(`❌ Some tests failed. Review the errors below:\n\n${results.map((r, i) => 
          `Test ${i + 1}: ${r.passed ? '✅' : '❌'}\n${r.message}`
        ).join('\n\n')}`);
      }
    } catch (error: any) {
      setCodeError(`Syntax Error: ${error.message}\n\nMake sure your function is properly defined and returns the sorted array.`);
    } finally {
      setIsCodeRunning(false);
    }
  };

  const handleAnswerSubmit = () => {
    setShowAnswer(true);
    const xpEarned = 50;
    addXP(xpEarned);
    setTotalXP(prev => prev + xpEarned);
    
    if (learningLevel < 5) {
      setTimeout(() => {
        setLearningLevel(prev => prev + 1);
        setUserAnswer('');
        setUserCode(getCurrentQuestion()?.initialCode || '');
        setCodeOutput('');
        setCodeError('');
        setShowAnswer(false);
        setShowHint(false);
      }, 4000);
    } else {
      setCompletedLevels(prev => ({ ...prev, [sortType]: 5 }));
    }
  };

  const resetLearning = () => {
    setLearningLevel(1);
    setUserAnswer('');
    setUserCode(getCurrentQuestion()?.initialCode || '');
    setCodeOutput('');
    setCodeError('');
    setShowAnswer(false);
    setShowHint(false);
    setTestResults([]);
    setStreak(0);
    if (timerRef.current) clearInterval(timerRef.current);
    setChallengeTimer(null);
  };

  // Auto-play logic (simplified for brevity - keep your existing implementation)
  useEffect(() => {
    if (isPlaying && mode === 'Auto' && !state.done && !isSwappingRef.current && !isPausedForPrediction) {
      stepTimeout.current = window.setTimeout(() => {
        executeStep();
      }, 800);
    }
    return () => { if (stepTimeout.current) clearTimeout(stepTimeout.current); };
  }, [isPlaying, state, mode, array, isPausedForPrediction]);

  const executeStep = () => {
    if (sortType === 'Bubble') stepBubble();
    else if (sortType === 'Selection') stepSelection();
    else if (sortType === 'Insertion') stepInsertion();
  };

  const performSwapWithAnimation = (idx1: number, idx2: number, nextState: Partial<typeof state>) => {
    isSwappingRef.current = true;
    setSwapping([idx1, idx2]);
    setTimeout(() => {
        setArray(prev => {
            const newArr = [...prev];
            [newArr[idx1], newArr[idx2]] = [newArr[idx2], newArr[idx1]];
            return newArr;
        });
        setTimeout(() => {
            setSwapping([]);
            setState(s => ({ ...s, ...nextState }));
            isSwappingRef.current = false;
        }, 400);
    }, 600);
  };

  const stepBubble = () => {
    const { i, j } = state;
    const n = array.length;
    if (i >= n - 1) { finishSort(); return; }
    if (j >= n - 1 - i) {
        setSortedIndices(prev => [...prev, n - 1 - i]);
        setState(s => ({ ...s, i: s.i + 1, j: 0 }));
        setComparing([]);
        return;
    }
    setCurrentLine(2);
    setComparing([j, j + 1]);
    setMsg(`Comparing neighbors: ${array[j]} vs ${array[j+1]}`);
    if (array[j] > array[j + 1]) {
        setCurrentLine(3);
        setMsg(`${array[j]} > ${array[j+1]}, swapping...`);
        performSwapWithAnimation(j, j + 1, { j: j + 1 });
    } else {
        setState(s => ({ ...s, j: s.j + 1 }));
    }
  };

  const stepSelection = () => {
    const { i, j, minIdx } = state;
    const n = array.length;
    if (i >= n - 1) { finishSort(); return; }
    if (j >= n) {
        setCurrentLine(5);
        if (minIdx !== i) {
            setMsg(`Placing minimum ${array[minIdx]} at position ${i}`);
            performSwapWithAnimation(i, minIdx, { i: i + 1, j: i + 2, minIdx: i + 1 });
        } else {
            setState(s => ({...s, i: s.i + 1, j: s.i + 2, minIdx: s.i + 1}));
        }
        setSortedIndices(prev => [...prev, i]);
        return;
    }
    if(j === i) {
      setCurrentLine(1);
      setMsg(`Assuming minimum is ${array[i]}`);
      setState(s => ({...s, j: s.j + 1}));
      return;
    }
    setCurrentLine(2);
    setComparing([minIdx, j]);
    setMsg(`Current min: ${array[minIdx]}, checking: ${array[j]}`);
    if (array[j] < array[minIdx]) {
        setCurrentLine(3);
        setMsg(`Found new minimum: ${array[j]}`);
        setState(s => ({ ...s, minIdx: j, j: s.j + 1 }));
    } else {
        setState(s => ({ ...s, j: s.j + 1 }));
    }
  };

  const stepInsertion = () => {
    const { i, j } = state;
    const n = array.length;
    if (i === 0) {
        setState({ ...state, i: 1, j: 1 });
        setSortedIndices([0]);
        setCurrentLine(0);
        return;
    }
    if (i >= n) { finishSort(); return; }
    setCurrentLine(2);
    setComparing([j - 1, j]);
    setMsg(`Is ${array[j-1]} > ${array[j]}?`);
    if (j > 0 && array[j - 1] > array[j]) {
        setCurrentLine(3);
        setMsg(`Yes! Shifting ${array[j-1]} right...`);
        performSwapWithAnimation(j - 1, j, { j: j - 1 });
    } else {
        setMsg(`No, ${array[j]} is in correct position!`);
        const newSorted = [];
        for (let k = 0; k <= i; k++) newSorted.push(k);
        setSortedIndices(newSorted);
        const nextI = i + 1;
        setState({ ...state, i: nextI, j: nextI });
        setComparing([]);
        setCurrentLine(0);
    }
  };

  const finishSort = () => {
    setState(s => ({ ...s, done: true }));
    setSortedIndices(array.map((_, idx) => idx));
    setComparing([]);
    setSwapping([]);
    setCurrentLine(-1);
    setIsPlaying(false);
    setMsg("🎉 Sorting complete! You've mastered the algorithm!");
    addXP(100);
  };

  const handleBarClick = (index: number) => {
    if (mode !== 'DIY' || state.done) return;
    let newSelected = [...diySelected];
    if (newSelected.includes(index)) {
      newSelected = newSelected.filter(i => i !== index);
    } else {
      newSelected.push(index);
    }
    setDiySelected(newSelected);
    setDiyError(null);

    if (newSelected.length === 2) {
      const [idx1, idx2] = newSelected;
      let isValid = false;
      let errorMsg = "";

      if (sortType === 'Bubble') {
        if (Math.abs(idx1 - idx2) !== 1) errorMsg = "Bubble Sort: Must swap adjacent elements only!";
        else isValid = true;
      } else {
        isValid = true;
      }

      if (isValid) {
        const nextArr = [...array];
        [nextArr[idx1], nextArr[idx2]] = [nextArr[idx2], nextArr[idx1]];
        setArray(nextArr);
        setMsg("Manual swap executed!");
        const isSorted = nextArr.every((v, i, arr) => i === 0 || v >= arr[i-1]);
        if (isSorted) {
           setState(s => ({ ...s, done: true }));
           setMsg("DIY Success! You sorted it manually!");
           addXP(200);
        }
      } else {
        setDiyError(errorMsg);
      }
      setTimeout(() => setDiySelected([]), 500);
    }
  };

  const currentCodeToDisplay = mode === 'Practice' 
    ? practiceCode 
    : (codeMode === 'HUMAN' ? ALGO_DATA[sortType].humanCode : ALGO_DATA[sortType].code);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 flex flex-col items-center bg-[#020617] text-slate-200 relative overflow-hidden">
      
      <div className="fixed top-20 left-0 w-full h-[500px] bg-indigo-600/10 blur-[150px] -z-10 rounded-full pointer-events-none"></div>

      <AnimatePresence>
        {showBrief && mode !== 'Practice' && (
          <MissionBrief 
            title={ALGO_DATA[sortType].problemTitle}
            subtitle={`Algorithm: ${ALGO_DATA[sortType].title}`}
            briefing={ALGO_DATA[sortType].problemStatement}
            objective={ALGO_DATA[sortType].conceptHook}
            onAccept={() => setShowBrief(false)}
          />
        )}
      </AnimatePresence>

      <div className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-3 space-y-6">
          <div className="mb-6 pl-2">
            <h1 className="text-4xl font-outfit font-black text-white uppercase tracking-tight mb-2">
              Algorithm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Arena</span>
            </h1>
            <div className="flex items-center gap-3 mt-3">
               <div className="h-[2px] w-12 bg-gradient-to-r from-indigo-500 to-transparent"></div>
               <p className="text-slate-400 font-medium text-sm">Learn by building, breaking, and optimizing</p>
            </div>
            
            {mode === 'Learn' && (
              <div className="mt-4 p-3 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-lg border border-purple-500/20">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm text-purple-200 font-bold">Level {learningLevel} of 5</p>
                  <p className="text-xs text-purple-300">{totalXP} XP</p>
                </div>
                <div className="w-full bg-purple-900/30 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(learningLevel / 5) * 100}%` }}
                  />
                </div>
                {streak > 0 && (
                  <p className="text-xs text-amber-400 mt-2">🔥 {streak} streak!</p>
                )}
              </div>
            )}
          </div>

          <Card className="p-6 bg-slate-900/50" glowColor="cyan">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-white mb-2">🧩 Choose Algorithm</h2>
              <p className="text-xs text-slate-400 leading-relaxed">Each solves the same problem differently</p>
            </div>
            
            <div className="space-y-3">
              {(Object.keys(ALGO_DATA) as SortType[]).map(algo => (
                <motion.button
                  key={algo}
                  onClick={() => {
                    setSortType(algo);
                    setLearningLevel(1);
                    resetLearning();
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left p-4 rounded-xl transition-all border-2 relative ${
                    sortType === algo 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg border-indigo-400' 
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{algo === 'Bubble' ? '🫧' : algo === 'Selection' ? '🎯' : '🃏'}</span>
                      <span className="font-bold">{ALGO_DATA[algo].title}</span>
                    </div>
                    {completedLevels[algo] === 5 && (
                      <span className="text-emerald-400">✅</span>
                    )}
                  </div>
                  <p className="text-xs opacity-80">{ALGO_DATA[algo].problemTitle}</p>
                </motion.button>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10">
              <label className="text-xs font-bold text-slate-400 mb-3 block">🎮 Mode</label>
              <div className="grid grid-cols-4 gap-2">
                <button onClick={() => setMode('Learn')} className={`py-3 rounded-lg text-xs font-bold border ${mode === 'Learn' ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' : 'bg-slate-800 text-slate-500 border-slate-600'}`}>
                  📚 Learn
                </button>
                <button onClick={() => setMode('Auto')} className={`py-3 rounded-lg text-xs font-bold border ${mode === 'Auto' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' : 'bg-slate-800 text-slate-500 border-slate-600'}`}>
                  👁️ Watch
                </button>
                <button onClick={() => setMode('DIY')} className={`py-3 rounded-lg text-xs font-bold border ${mode === 'DIY' ? 'bg-amber-500/20 text-amber-400 border-amber-500/50' : 'bg-slate-800 text-slate-500 border-slate-600'}`}>
                  ✋ DIY
                </button>
                <button onClick={() => setMode('Practice')} className={`py-3 rounded-lg text-xs font-bold border ${mode === 'Practice' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50' : 'bg-slate-800 text-slate-500 border-slate-600'}`}>
                  💻 Code
                </button>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-900/50 border-white/5" glowColor="indigo">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="text-3xl">
                {sortType === 'Bubble' ? '🫧' : sortType === 'Selection' ? '🎯' : '🃏'}
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">{ALGO_DATA[sortType].title}</h3>
                <p className="text-xs text-slate-400">Core Concept</p>
              </div>
            </div>
            
            <div className="mb-6 p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <h4 className="font-semibold text-indigo-200 mb-2">💡 Why This Works</h4>
              <p className="text-sm text-indigo-100/90 leading-relaxed">{ALGO_DATA[sortType].whyThisWorks}</p>
            </div>
            
            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-400 mb-2 uppercase">🎯 When To Use</h4>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{ALGO_DATA[sortType].whenToUse}</p>
            </div>
            
            <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <h5 className="font-semibold text-emerald-200 mb-1">🌍 Real World</h5>
              <p className="text-xs text-emerald-100/90 leading-relaxed">{ALGO_DATA[sortType].realWorldExample}</p>
            </div>
          </Card>
        </div>

        {/* CENTER COLUMN */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="flex-grow min-h-[600px] relative flex flex-col bg-[#0B0F1E] border-white/5 overflow-hidden rounded-[2.5rem]" glowColor="indigo">
            
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20 pointer-events-none">
              <div className="flex flex-col gap-2 pointer-events-auto">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
                  <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                  <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider font-bold">
                    {mode === 'Learn' ? 'Learning Mode' : isPlaying ? 'Running' : 'Ready'}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pointer-events-auto">
                {mode === 'Auto' && (
                  <Button 
                    variant={isPlaying ? 'danger' : 'primary'} 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="h-10 px-6 rounded-full font-bold text-[10px] uppercase"
                  >
                    {isPlaying ? '⏸ Pause' : '▶️ Run'}
                  </Button>
                )}
                <Button variant="outline" onClick={reset} className="w-10 h-10 p-0 rounded-full">
                  <i className="fas fa-rotate-right text-xs"></i>
                </Button>
              </div>
            </div>

            {mode === 'Practice' ? (
              <div className="pt-20 h-full">
                <PracticeMode 
                  array={array} setArray={setArray} 
                  onUpdateCode={setPracticeCode} onUpdateMessage={setPracticeMessage} onExitPractice={() => setMode('Auto')}
                  comparing={comparing} setComparing={setComparing} swapping={swapping} setSwapping={setSwapping}
                />
              </div>
            ) : (
              <div className="flex-grow relative flex flex-col">
                <div className="pt-20 pb-6 px-8">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {ALGO_DATA[sortType].problemTitle}
                    </h3>
                    <p className="text-sm text-slate-400 max-w-md mx-auto">
                      {mode === 'Learn' ? getCurrentQuestion()?.title : ALGO_DATA[sortType].problemStatement}
                    </p>
                  </div>
                </div>

                <div className="flex-grow relative flex items-end justify-center pb-20 px-12">
                  <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[linear-gradient(to_top,rgba(79,70,229,0.1)_1px,transparent_1px),linear-gradient(to_right,rgba(79,70,229,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [transform:rotateX(60deg)] origin-bottom opacity-50"></div>

                  <AnimatePresence>
                    {array.map((val, idx) => {
                      const isComparing = comparing.includes(idx);
                      const isSwapping = swapping.includes(idx);
                      const isSorted = sortedIndices.includes(idx);
                      const isSelected = diySelected.includes(idx);
                      const height = (val / (sortType === 'Selection' ? 100 : sortType === 'Bubble' ? 100 : 10)) * 60;

                      return (
                        <motion.div
                          layout key={`${idx}-${val}`} onClick={() => handleBarClick(idx)}
                          initial={{ opacity: 0, y: 50 }} 
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ scale: mode === 'DIY' ? 1.05 : 1.02 }}
                          className={`
                            relative flex-1 min-w-[20px] max-w-[50px] mx-1 rounded-t-lg flex flex-col justify-end items-center pb-2 cursor-pointer transition-all
                            ${isSwapping ? 'bg-gradient-to-t from-rose-500 to-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.6)] z-30' : ''}
                            ${isComparing ? 'bg-gradient-to-t from-indigo-500 to-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.6)] z-20' : ''}
                            ${isSorted ? 'bg-gradient-to-t from-emerald-500 to-emerald-400' : 'bg-gradient-to-t from-slate-700 to-slate-600'}
                            ${isSelected ? 'ring-2 ring-amber-400' : ''}
                          `}
                          style={{ height: `${height}%` }}
                        >
                          <span className="font-mono font-bold text-xs text-white">{val}</span>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {state.done && (
                    <motion.div 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                      className="absolute inset-0 bg-[#0B0F1E]/95 backdrop-blur-md flex items-center justify-center z-40"
                    >
                      <div className="text-center max-w-md">
                        <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                          <i className="fas fa-check text-4xl text-white"></i>
                        </div>
                        <h2 className="text-4xl font-black text-white mb-3">
                          {mode === 'DIY' ? '🎉 You Did It!' : '✨ Algorithm Complete!'}
                        </h2>
                        <div className="space-y-3">
                          <Button onClick={() => navigate('/visualizer')} variant="primary" className="w-full">
                            📊 See Performance
                          </Button>
                          <Button onClick={reset} variant="secondary" className="w-full">
                            🔄 Try Again
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            <div className="h-16 bg-[#020617] border-t border-white/5 flex items-center px-6 gap-4 z-20">
              <span className="text-indigo-500 font-mono animate-pulse">&gt;</span>
              <span className="font-mono text-xs text-indigo-100/80 truncate">{msg}</span>
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN - ENHANCED LEARNING INTERFACE */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {mode === 'Learn' ? (
            <Card className="flex-grow flex flex-col p-0 overflow-hidden bg-gradient-to-br from-purple-900 to-indigo-900 border border-purple-500/30 rounded-[2rem]" glowColor="purple">
              <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 p-4 border-b border-purple-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">
                        {getCurrentQuestion()?.type === 'concept' ? '🤔' :
                         getCurrentQuestion()?.type === 'trace' ? '👣' :
                         getCurrentQuestion()?.type === 'code' ? '💻' :
                         getCurrentQuestion()?.type === 'optimize' ? '⚡' : '🏗️'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Level {learningLevel} of 5</h3>
                      <p className="text-xs text-purple-200">{getCurrentQuestion()?.title}</p>
                    </div>
                  </div>
                  {challengeTimer !== null && challengeTimer > 0 && (
                    <div className="text-amber-400 font-mono text-sm">
                      ⏱️ {Math.floor(challengeTimer / 60)}:{String(challengeTimer % 60).padStart(2, '0')}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-grow p-6 overflow-y-auto">
                {getCurrentQuestion() && (
                  <>
                    <div className="mb-6">
                      <p className="text-sm text-purple-100 leading-relaxed whitespace-pre-line">
                        {getCurrentQuestion()?.question}
                      </p>
                    </div>

                    {getCurrentQuestion()?.hint && showHint && !showAnswer && (
                      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-4">
                        <p className="text-sm text-amber-200">💡 {getCurrentQuestion()?.hint}</p>
                      </div>
                    )}

                    <div className="mb-6">
                      {(getCurrentQuestion()?.type === 'code' || getCurrentQuestion()?.type === 'implement' || getCurrentQuestion()?.type === 'optimize') ? (
                        <div className="bg-[#1a1a2e] border border-purple-500/30 rounded-lg overflow-hidden">
                          <div className="bg-[#16213e] p-2 border-b border-purple-500/20 flex justify-between">
                            <span className="text-xs text-purple-300 font-mono">editor.js</span>
                            <div className="flex gap-2">
                              {!showHint && getCurrentQuestion()?.hint && (
                                <button onClick={() => setShowHint(true)} className="text-xs text-amber-400 px-2 py-1 rounded bg-amber-500/10">
                                  💡 Hint
                                </button>
                              )}
                              <button
                                onClick={runUserCode}
                                disabled={isCodeRunning || !userCode.trim()}
                                className="text-xs bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 text-white px-3 py-1 rounded"
                              >
                                {isCodeRunning ? '⏳ Testing...' : '▶️ Run Tests'}
                              </button>
                            </div>
                          </div>
                          <textarea
                            value={userCode}
                            onChange={(e) => {
                              setUserCode(e.target.value);
                              setCodeError('');
                              setCodeOutput('');
                            }}
                            placeholder="Write your code here..."
                            className="w-full h-64 p-4 bg-[#1a1a2e] text-green-300 font-mono text-sm resize-none focus:outline-none"
                            spellCheck={false}
                          />
                        </div>
                      ) : (
                        <textarea
                          value={userAnswer}
                          onChange={(e) => setUserAnswer(e.target.value)}
                          placeholder="Type your answer here..."
                          className="w-full h-32 p-4 bg-purple-900/30 border border-purple-500/30 rounded-lg text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      )}

                      {(codeOutput || codeError) && (
                        <div className={`mt-4 p-4 rounded-lg border font-mono text-xs whitespace-pre-line ${
                          codeError ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' : 
                          'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        }`}>
                          {codeError || codeOutput}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {!showAnswer ? (
                        <div className="flex gap-3">
                          <Button
                            onClick={(getCurrentQuestion()?.type === 'code' || getCurrentQuestion()?.type === 'implement' || getCurrentQuestion()?.type === 'optimize') ? runUserCode : handleAnswerSubmit}
                            disabled={(getCurrentQuestion()?.type === 'code' || getCurrentQuestion()?.type === 'implement' || getCurrentQuestion()?.type === 'optimize') ? !userCode.trim() : !userAnswer.trim()}
                            variant="primary"
                            className="flex-1"
                          >
                            {(getCurrentQuestion()?.type === 'code' || getCurrentQuestion()?.type === 'implement' || getCurrentQuestion()?.type === 'optimize') ? '🚀 Run Tests' : '✅ Submit'}
                          </Button>
                          {getCurrentQuestion()?.hint && !showHint && (
                            <Button onClick={() => setShowHint(true)} variant="outline" className="px-6 border-amber-500/50 text-amber-400">
                              💡
                            </Button>
                          )}
                          {getCurrentQuestion()?.type === 'concept' && (
                            <Button onClick={() => setShowAnswer(true)} variant="secondary">
                              👁️ Answer
                            </Button>
                          )}
                        </div>
                      ) : (
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                          <h5 className="font-semibold text-emerald-200 mb-2">✅ Solution:</h5>
                          <pre className="text-sm text-emerald-100 whitespace-pre-wrap font-mono">
                            {getCurrentQuestion()?.answer}
                          </pre>
                          {learningLevel < 5 && (
                            <Button onClick={() => {
                              setLearningLevel(prev => prev + 1);
                              setUserAnswer('');
                              setUserCode(getCurrentQuestion()?.initialCode || '');
                              setShowAnswer(false);
                              setShowHint(false);
                            }} variant="primary" className="mt-4 w-full">
                              Next Level →
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="bg-purple-800/30 p-4 border-t border-purple-500/20">
                <div className="flex justify-between items-center">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(level => (
                      <div
                        key={level}
                        className={`w-3 h-3 rounded-full border-2 ${
                          level <= learningLevel ? 'bg-purple-400 border-purple-300' : 'bg-slate-600 border-slate-500'
                        }`}
                      />
                    ))}
                  </div>
                  <Button onClick={() => setMode('Auto')} variant="outline" className="text-xs px-4 py-2">
                    👁️ Watch
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="flex-grow flex flex-col p-0 overflow-hidden bg-[#1e1e1e] rounded-[2rem]" glowColor="amber">
              <div className="bg-[#18181b] p-4 border-b border-white/5 flex justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">
                    {codeMode === 'HUMAN' ? 'Plain English' : `${sortType}.js`}
                  </span>
                </div>
                
                <div className="flex bg-black/40 rounded-lg p-1">
                  <button onClick={() => setCodeMode('JS')} className={`px-3 py-1 rounded text-[9px] font-bold ${codeMode === 'JS' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}>CODE</button>
                  <button onClick={() => setCodeMode('HUMAN')} className={`px-3 py-1 rounded text-[9px] font-bold ${codeMode === 'HUMAN' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>HUMAN</button>
                </div>
              </div>

              <div className="flex-grow p-6 font-mono text-sm text-slate-300 overflow-y-auto bg-[#09090b]">
                {currentCodeToDisplay.map((line, idx) => (
                  <div 
                    key={idx}
                    className={`px-3 py-0.5 rounded ${currentLine === idx ? 'bg-indigo-500/10' : ''}`}
                  >
                    <span className="inline-block w-6 text-slate-600 mr-4">{idx + 1}</span>
                    <span className={codeMode === 'HUMAN' ? 'text-emerald-100/90 italic' : ''}>{line}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#18181b] p-6 border-t border-white/5">
                <h4 className="text-xs font-bold text-slate-400 mb-3">💭 Explanation</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {currentLine !== -1 ? ALGO_DATA[sortType].explanations[currentLine] : "Click RUN to see the algorithm in action!"}
                </p>
              </div>
            </Card>
          )}
          
          <Button variant="outline" className="w-full text-xs" onClick={() => navigate('/map')}>
            ← Return to Map
          </Button>
        </div>

      </div>
    </div>
  );
};

export default Level;