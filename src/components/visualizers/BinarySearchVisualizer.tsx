"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Search } from "lucide-react";

export default function BinarySearchVisualizer() {
  const initialArray = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  const [array] = useState(initialArray);
  const [targetVal, setTargetVal] = useState("23");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [leftIdx, setLeftIdx] = useState<number | null>(null);
  const [rightIdx, setRightIdx] = useState<number | null>(null);
  const [midIdx, setMidIdx] = useState<number | null>(null);
  const [foundIdx, setFoundIdx] = useState<number | null>(null);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const reset = () => {
    setLeftIdx(null);
    setRightIdx(null);
    setMidIdx(null);
    setFoundIdx(null);
  };

  const handleSearch = async () => {
    if (isAnimating || !targetVal) return;
    setIsAnimating(true);
    reset();
    
    const target = parseInt(targetVal);
    let l = 0;
    let r = array.length - 1;
    
    setInfoPanel({
      title: "Binary Search",
      description: `Starting search for ${target}. Initialize Left = 0, Right = ${r}.`,
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    });
    
    setLeftIdx(l);
    setRightIdx(r);
    await new Promise(res => setTimeout(res, 1500));

    while (l <= r) {
      let m = Math.floor((l + r) / 2);
      setMidIdx(m);
      
      setInfoPanel({
        title: "Calculate Mid",
        description: `Mid = Math.floor((${l} + ${r}) / 2) = ${m}. Array[${m}] is ${array[m]}.`,
      });
      await new Promise(res => setTimeout(res, 1500));

      if (array[m] === target) {
        setFoundIdx(m);
        setInfoPanel({
          title: "Target Found!",
          description: `Array[${m}] === ${target}. Target found at index ${m}!`,
        });
        setIsAnimating(false);
        return;
      }

      if (array[m] < target) {
        setInfoPanel({
          title: "Adjust Left",
          description: `${array[m]} < ${target}. The target must be in the right half. Left becomes Mid + 1 (${m + 1}).`,
        });
        l = m + 1;
        setLeftIdx(l);
      } else {
        setInfoPanel({
          title: "Adjust Right",
          description: `${array[m]} > ${target}. The target must be in the left half. Right becomes Mid - 1 (${m - 1}).`,
        });
        r = m - 1;
        setRightIdx(r);
      }
      setMidIdx(null);
      await new Promise(res => setTimeout(res, 1500));
    }

    setInfoPanel({
      title: "Target Not Found",
      description: `Left (${l}) > Right (${r}). Target ${target} is not in the array.`,
    });
    setLeftIdx(null);
    setRightIdx(null);
    setMidIdx(null);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-blue sketch-border-blue inline-block px-6 py-2 bg-white transform -rotate-1">
          Binary Search
        </h2>
      </div>

      <div className="flex flex-wrap gap-4 mb-16 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Target Value</label>
          <input 
            type="number" 
            value={targetVal}
            onChange={(e) => setTargetVal(e.target.value)}
            disabled={isAnimating}
            className="w-24 px-3 py-2 sketch-border-blue outline-none focus:bg-blue-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            placeholder="e.g. 23"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch();
            }}
          />
        </div>

        <button onClick={handleSearch} disabled={isAnimating || !targetVal} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Search size={18} /> Search
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-[300px]">
        <div className="flex flex-wrap justify-center gap-2 max-w-5xl">
          {array.map((val, idx) => {
            const isLeft = idx === leftIdx;
            const isRight = idx === rightIdx;
            const isMid = idx === midIdx;
            const isFound = idx === foundIdx;
            
            // Out of bounds check (greyed out)
            const isOut = leftIdx !== null && rightIdx !== null && (idx < leftIdx || idx > rightIdx) && !isFound;
            
            let borderClass = "border-foreground";
            let bgClass = "bg-white";
            let textClass = "text-foreground";
            
            if (isFound) {
              borderClass = "border-dsa-green";
              bgClass = "bg-dsa-green/20 sketch-border-green";
              textClass = "text-dsa-green";
            } else if (isMid) {
              borderClass = "border-dsa-orange";
              bgClass = "bg-dsa-orange/20 sketch-border-orange";
              textClass = "text-dsa-orange";
            }
            
            return (
              <div key={idx} className="flex flex-col items-center gap-4">
                {/* Pointer indicator */}
                <div className="h-8 font-hand font-bold text-xl flex gap-1 items-end justify-center">
                  {isLeft && <span className="text-dsa-blue flex flex-col items-center">L<span className="text-sm">↓</span></span>}
                  {isMid && <span className="text-dsa-orange flex flex-col items-center">M<span className="text-sm">↓</span></span>}
                  {isRight && <span className="text-dsa-red flex flex-col items-center">R<span className="text-sm">↓</span></span>}
                </div>
                
                {/* Array cell */}
                <motion.div
                  layout
                  className={`w-14 h-14 flex items-center justify-center font-hand font-bold text-2xl border-2 ${borderClass} ${bgClass} ${textClass} ${isOut ? 'opacity-30' : 'opacity-100'} transition-opacity duration-500 sketch-border`}
                >
                  {val}
                </motion.div>
                
                {/* Index */}
                <div className="text-foreground/40 font-mono text-xs">{idx}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
