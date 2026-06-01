"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Plus, Trash2, Search } from "lucide-react";

// Helper to generate a random id for elements so framer-motion tracks them correctly
const genId = () => Math.random().toString(36).substring(2, 9);

type ArrayElement = {
  id: string;
  value: number;
  highlight?: boolean;
};

export default function ArrayVisualizer() {
  const [array, setArray] = useState<ArrayElement[]>([
    { id: genId(), value: 10 },
    { id: genId(), value: 20 },
    { id: genId(), value: 30 },
    { id: genId(), value: 40 },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handleInsertEnd = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setArray([...array, { id: genId(), value: val }]);
    setInfoPanel({
      title: "Insert at End",
      description: `Added ${val} to the end of the array. The array uses the next available memory slot.`,
      timeComplexity: "O(1) amortized",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handleInsertBeginning = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setArray([{ id: genId(), value: val }, ...array]);
    setInfoPanel({
      title: "Insert at Beginning",
      description: `Added ${val} to the beginning. All existing elements had to be shifted right by one position to make room.`,
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handleDeleteEnd = () => {
    if (array.length === 0 || isAnimating) return;
    setArray(array.slice(0, -1));
    setInfoPanel({
      title: "Delete from End",
      description: "Removed the last element. No shifting of other elements was required.",
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  const handleDeleteBeginning = () => {
    if (array.length === 0 || isAnimating) return;
    setArray(array.slice(1));
    setInfoPanel({
      title: "Delete from Beginning",
      description: "Removed the first element. All remaining elements had to be shifted left by one position.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });
  };

  const handleSearch = async () => {
    if (!inputValue || isAnimating) return;
    const target = parseInt(inputValue);
    setIsAnimating(true);
    
    setInfoPanel({
      title: "Linear Search",
      description: `Searching for ${target}. We check each element sequentially from left to right.`,
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });

    let found = false;
    for (let i = 0; i < array.length; i++) {
      setArray(prev => prev.map((el, idx) => idx === i ? { ...el, highlight: true } : el));
      
      await new Promise(r => setTimeout(r, 600));
      
      setArray(prev => {
        const currentArray = [...prev];
        if (currentArray[i]) {
          if (currentArray[i].value === target) {
            found = true;
          } else {
            currentArray[i] = { ...currentArray[i], highlight: false };
          }
        }
        return currentArray;
      });

      if (found) {
        setInfoPanel({
          title: "Linear Search",
          description: `Found ${target} at index ${i}! Search terminates.`,
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)"
        });
        
        setTimeout(() => {
          setArray(prev => prev.map(el => ({ ...el, highlight: false })));
          setIsAnimating(false);
        }, 1500);
        return;
      }
    }
    
    setInfoPanel({
      title: "Linear Search",
      description: `Element ${target} not found in the array after checking all elements.`,
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-blue sketch-border inline-block px-6 py-2 bg-white transform -rotate-2">
          Array
        </h2>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-16 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Value</label>
          <input 
            type="number" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isAnimating}
            className="w-24 px-3 py-2 sketch-border-blue outline-none focus:bg-blue-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            placeholder="e.g. 5"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleInsertEnd();
            }}
          />
        </div>

        <div className="flex gap-2">
          <button onClick={handleInsertBeginning} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-3 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Plus size={16} /> Start
          </button>
          <button onClick={handleInsertEnd} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-3 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Plus size={16} /> End
          </button>
        </div>
        
        <div className="h-10 w-px bg-foreground/20 mx-2 hidden sm:block"></div>

        <div className="flex gap-2">
          <button onClick={handleDeleteBeginning} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-3 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Trash2 size={16} /> Start
          </button>
          <button onClick={handleDeleteEnd} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-3 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Trash2 size={16} /> End
          </button>
        </div>

        <div className="h-10 w-px bg-foreground/20 mx-2 hidden md:block"></div>

        <button onClick={handleSearch} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Search size={16} /> Search
        </button>
      </div>

      {/* Array Canvas */}
      <div className="flex-1 flex items-center justify-center w-full min-h-[300px]">
        <div className="flex flex-wrap justify-center gap-2 w-full max-w-4xl p-12 sketch-border border-dashed bg-foreground/5 min-h-[200px] relative">
          <span className="absolute top-4 left-4 font-hand text-foreground/40 text-lg -rotate-3">Memory</span>
          
          <AnimatePresence mode="popLayout">
            {array.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -50, scale: 0.5 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  backgroundColor: item.highlight ? "var(--dsa-yellow)" : "#ffffff"
                }}
                exit={{ opacity: 0, y: 50, scale: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                  mass: 0.5
                }}
                className="relative group"
              >
                <div className="w-16 h-16 sketch-border-blue flex items-center justify-center text-2xl font-hand font-bold shadow-[4px_4px_0_0_rgba(37,99,235,0.2)] transition-colors duration-300 relative z-10">
                  {item.value}
                </div>
                {/* Index label */}
                <div className="absolute -bottom-8 left-0 right-0 text-center font-mono text-sm text-foreground/40 font-bold bg-white/50 sketch-border px-1">
                  [{index}]
                </div>
                
                {/* Visual "Contiguous memory" connector if not last element */}
                {index < array.length - 1 && (
                  <div className="absolute top-1/2 -right-2 w-2 h-1 bg-dsa-blue/30 -translate-y-1/2 z-0"></div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {array.length === 0 && (
            <div className="text-foreground/40 font-hand text-2xl flex items-center h-16">
              Array is empty. Insert elements to start!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
