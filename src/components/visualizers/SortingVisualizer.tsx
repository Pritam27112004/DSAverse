"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Play, Shuffle } from "lucide-react";

export default function SortingVisualizer() {
  const defaultArray = [40, 15, 60, 20, 85, 30, 50, 10, 75, 25];
  // Counting sort prefers small ranges with duplicates
  const countingArray = [5, 2, 8, 2, 9, 5, 1, 8, 3, 2];
  
  const [algo, setAlgo] = useState("bubble");
  const [array, setArray] = useState(defaultArray);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [comparing, setComparing] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  
  // For counting sort specifically
  const [counts, setCounts] = useState<number[]>([]);
  const [showCounts, setShowCounts] = useState(false);

  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handleAlgoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newAlgo = e.target.value;
    setAlgo(newAlgo);
    if (newAlgo === "counting") {
      setArray([...countingArray]);
    } else {
      setArray([...defaultArray]);
    }
    setSorted([]);
    setComparing([]);
    setShowCounts(false);
  };

  const handleShuffle = () => {
    if (isAnimating) return;
    const baseArray = algo === "counting" ? countingArray : defaultArray;
    const newArr = [...baseArray].sort(() => Math.random() - 0.5);
    setArray(newArr);
    setSorted([]);
    setComparing([]);
    setShowCounts(false);
    setInfoPanel({
      title: "Shuffle",
      description: "Array randomly shuffled. Ready for sorting!",
    });
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const handleBubbleSort = async () => {
    let currentArray = [...array];
    let n = currentArray.length;
    let newlySorted = [];

    setInfoPanel({
      title: "Bubble Sort",
      description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)"
    });

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([currentArray[j], currentArray[j + 1]]);
        await sleep(300);
        
        if (currentArray[j] > currentArray[j + 1]) {
          let temp = currentArray[j];
          currentArray[j] = currentArray[j + 1];
          currentArray[j + 1] = temp;
          setArray([...currentArray]);
          
          setInfoPanel({
            title: "Swap",
            description: `${currentArray[j+1]} < ${currentArray[j]}, swapping them.`,
          });
          
          await sleep(300);
        }
      }
      newlySorted.push(currentArray[n - i - 1]);
      setSorted([...newlySorted]);
    }
    newlySorted.push(currentArray[0]);
    setSorted([...newlySorted]);
    setComparing([]);
  };

  const handleInsertionSort = async () => {
    let currentArray = [...array];
    let n = currentArray.length;
    let newlySorted = [currentArray[0]];
    
    setSorted([...newlySorted]);

    setInfoPanel({
      title: "Insertion Sort",
      description: "Builds the final sorted array one item at a time. It takes an element and inserts it into its correct position in the already sorted part.",
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)"
    });

    for (let i = 1; i < n; i++) {
      let key = currentArray[i];
      let j = i - 1;
      
      setComparing([key]);
      setInfoPanel({
        title: "Insert Element",
        description: `Taking element ${key} and finding its correct position in the sorted left portion.`,
      });
      await sleep(500);

      while (j >= 0 && currentArray[j] > key) {
        setComparing([key, currentArray[j]]);
        await sleep(300);
        
        currentArray[j + 1] = currentArray[j];
        j = j - 1;
        setArray([...currentArray]);
      }
      currentArray[j + 1] = key;
      setArray([...currentArray]);
      
      newlySorted.push(key);
      setSorted([...currentArray.slice(0, i + 1)]);
      await sleep(300);
    }
    
    setComparing([]);
  };

  const handleSelectionSort = async () => {
    let currentArray = [...array];
    let n = currentArray.length;
    let newlySorted = [];

    setInfoPanel({
      title: "Selection Sort",
      description: "Divides the input list into two parts: a sorted sublist built up from left to right, and a sublist of the remaining unsorted items.",
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)"
    });

    for (let i = 0; i < n; i++) {
      let minIdx = i;
      setComparing([currentArray[i]]);
      
      for (let j = i + 1; j < n; j++) {
        setComparing([currentArray[minIdx], currentArray[j]]);
        setInfoPanel({
          title: "Finding Minimum",
          description: `Current min is ${currentArray[minIdx]}. Comparing with ${currentArray[j]}.`,
        });
        await sleep(300);

        if (currentArray[j] < currentArray[minIdx]) {
          minIdx = j;
          setComparing([currentArray[minIdx]]);
          await sleep(200);
        }
      }

      if (minIdx !== i) {
        setInfoPanel({
          title: "Swap",
          description: `Swapping ${currentArray[i]} with new minimum ${currentArray[minIdx]}.`,
        });
        let temp = currentArray[i];
        currentArray[i] = currentArray[minIdx];
        currentArray[minIdx] = temp;
        setArray([...currentArray]);
        await sleep(400);
      }
      
      newlySorted.push(currentArray[i]);
      setSorted([...newlySorted]);
    }
    setComparing([]);
  };

  const handleShellSort = async () => {
    let currentArray = [...array];
    let n = currentArray.length;

    setInfoPanel({
      title: "Shell Sort",
      description: "An optimization of insertion sort that allows the exchange of items that are far apart, reducing the gap on each pass.",
      timeComplexity: "O(n log n) depending on gap sequence",
      spaceComplexity: "O(1)"
    });

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      setInfoPanel({
        title: "Gap Sequence",
        description: `Current gap size: ${gap}. Comparing elements ${gap} steps apart.`,
      });
      await sleep(800);

      for (let i = gap; i < n; i++) {
        let temp = currentArray[i];
        let j;
        
        for (j = i; j >= gap && currentArray[j - gap] > temp; j -= gap) {
          setComparing([currentArray[j - gap], temp]);
          await sleep(400);
          
          currentArray[j] = currentArray[j - gap];
          setArray([...currentArray]);
        }
        
        if (j !== i) {
          currentArray[j] = temp;
          setArray([...currentArray]);
        }
      }
    }
    
    setSorted([...currentArray]);
    setComparing([]);
  };

  const handleCountingSort = async () => {
    let currentArray = [...array];
    let max = Math.max(...currentArray);
    
    setInfoPanel({
      title: "Counting Sort",
      description: "An integer sorting algorithm that counts the number of objects that possess distinct key values.",
      timeComplexity: "O(n + k)",
      spaceComplexity: "O(k)"
    });

    let countArr = new Array(max + 1).fill(0);
    setShowCounts(true);
    setCounts([...countArr]);
    await sleep(500);

    for (let i = 0; i < currentArray.length; i++) {
      setComparing([i]); 
      countArr[currentArray[i]]++;
      setCounts([...countArr]);
      
      setInfoPanel({
        title: "Counting Frequencies",
        description: `Found ${currentArray[i]}, incrementing its count at index ${currentArray[i]}.`,
      });
      await sleep(400);
    }

    setComparing([]);
    
    let sortedIdx = 0;
    let newlySorted: number[] = [];
    
    for (let val = 0; val < countArr.length; val++) {
      while (countArr[val] > 0) {
        setCounts(prev => {
           let n = [...prev];
           n[val]--;
           return n;
        });
        
        currentArray[sortedIdx] = val;
        setArray([...currentArray]);
        newlySorted.push(sortedIdx);
        setSorted([...newlySorted]);
        
        setInfoPanel({
          title: "Reconstructing Array",
          description: `Placing ${val} into the sorted array. Count left for ${val}: ${countArr[val] - 1}`,
        });
        
        countArr[val]--;
        sortedIdx++;
        await sleep(400);
      }
    }
    
    setShowCounts(false);
  };

  const handleStartSort = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    if (algo === "bubble") await handleBubbleSort();
    else if (algo === "insertion") await handleInsertionSort();
    else if (algo === "selection") await handleSelectionSort();
    else if (algo === "shell") await handleShellSort();
    else if (algo === "counting") await handleCountingSort();
    
    setInfoPanel({
      title: "Sorted!",
      description: "The array is now fully sorted.",
    });
    
    setIsAnimating(false);
  };

  const maxVal = algo === "counting" ? 10 : 100;
  
  return (
    <div className="flex flex-col h-full items-center p-8 overflow-y-auto">
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-orange sketch-border-orange inline-block px-6 py-2 bg-white transform rotate-1">
          Sorting Algorithms
        </h2>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Algorithm</label>
          <select 
            value={algo}
            onChange={handleAlgoChange}
            disabled={isAnimating}
            className="px-3 py-2 sketch-border outline-none focus:bg-orange-50 transition-colors font-hand text-xl disabled:opacity-50 cursor-pointer bg-white"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="shell">Shell Sort</option>
            <option value="counting">Counting Sort</option>
          </select>
        </div>

        <button onClick={handleStartSort} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
          <Play size={18} /> Start Sort
        </button>
        
        <button onClick={handleShuffle} disabled={isAnimating} className="bg-dsa-orange/10 text-dsa-orange border-2 border-dsa-orange px-4 py-2 sketch-border hover:bg-dsa-orange hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
          <Shuffle size={18} /> Shuffle
        </button>
      </div>

      {showCounts && (
        <div className="w-full max-w-4xl mb-8 p-4 sketch-border bg-white shadow-sm">
          <div className="text-sm font-bold text-foreground/50 uppercase mb-2">Frequency Array (Counting Sort)</div>
          <div className="flex gap-1 overflow-x-auto">
            {counts.map((count, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-8 h-8 border flex items-center justify-center font-bold font-hand ${count > 0 ? 'bg-dsa-yellow border-dsa-orange text-dsa-orange' : 'bg-foreground/5 border-foreground/20 text-foreground/40'}`}>
                  {count}
                </div>
                <div className="text-xs font-mono text-foreground/40 mt-1">{idx}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 flex items-end justify-center w-full min-h-[300px] pb-12">
        <div className="flex items-end gap-2 h-64 border-b-4 border-foreground/80 px-8 py-2 w-full max-w-4xl">
          <AnimatePresence mode="popLayout">
            {array.map((val, idx) => {
              const key = algo === "counting" ? idx : val;
              
              let colorClass = "bg-dsa-blue/80 sketch-border-blue";
              
              if (algo === "counting") {
                if (comparing.includes(idx)) colorClass = "bg-dsa-yellow sketch-border-orange z-10 scale-105";
                if (sorted.includes(idx)) colorClass = "bg-dsa-green sketch-border-green";
              } else {
                if (comparing.includes(val)) colorClass = "bg-dsa-yellow sketch-border-orange z-10 scale-105";
                if (sorted.includes(val)) colorClass = "bg-dsa-green sketch-border-green";
                if (algo === "insertion" && idx < sorted.length) colorClass = "bg-dsa-green sketch-border-green";
              }
              
              const heightPercent = Math.max(10, (val / maxVal) * 100);
              
              return (
                <motion.div
                  key={key}
                  layout
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`flex-1 flex flex-col items-center justify-end shadow-[2px_2px_0_0_#171717] border-2 border-foreground ${colorClass} min-w-[20px]`}
                  style={{ height: `${heightPercent}%`, borderRadius: "10px 10px 0 0" }}
                >
                  <div className="mb-2 font-hand font-bold text-foreground bg-white/70 px-1 rounded backdrop-blur-sm sketch-border text-sm sm:text-base">{val}</div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
