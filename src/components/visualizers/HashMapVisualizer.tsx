"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Plus, Search, ArrowRight } from "lucide-react";

type Entry = {
  key: string;
  value: string;
};

export default function HashMapVisualizer() {
  const numBuckets = 5;
  const [buckets, setBuckets] = useState<Entry[][]>(Array.from({ length: numBuckets }, () => []));
  const [inputKey, setInputKey] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [hashingInfo, setHashingInfo] = useState<{key: string, hash: number} | null>(null);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const simpleHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash += str.charCodeAt(i);
    }
    return hash % numBuckets;
  };

  const handleInsert = async () => {
    if (!inputKey || !inputValue || isAnimating) return;
    setIsAnimating(true);
    
    const hashIdx = simpleHash(inputKey);
    
    setInfoPanel({
      title: "Hashing...",
      description: `Calculating hash for key "${inputKey}". Summing ASCII values and taking modulo ${numBuckets}.`,
      timeComplexity: "O(1)",
    });

    setHashingInfo({ key: inputKey, hash: hashIdx });
    
    await new Promise(r => setTimeout(r, 1500));
    
    setInfoPanel({
      title: "Insert into Bucket",
      description: `Hash is ${hashIdx}. Placing [${inputKey}: ${inputValue}] into bucket ${hashIdx}. Handling collisions via chaining.`,
      timeComplexity: "O(1) avg",
    });

    setBuckets(prev => {
      const newBuckets = [...prev];
      const bucket = [...newBuckets[hashIdx]];
      const existingIdx = bucket.findIndex(e => e.key === inputKey);
      if (existingIdx >= 0) {
        bucket[existingIdx] = { key: inputKey, value: inputValue };
      } else {
        bucket.push({ key: inputKey, value: inputValue });
      }
      newBuckets[hashIdx] = bucket;
      return newBuckets;
    });

    setHashingInfo(null);
    setInputKey("");
    setInputValue("");
    setIsAnimating(false);
  };

  const handleSearch = async () => {
    if (!inputKey || isAnimating) return;
    setIsAnimating(true);
    const hashIdx = simpleHash(inputKey);
    
    setHashingInfo({ key: inputKey, hash: hashIdx });
    
    await new Promise(r => setTimeout(r, 1500));
    
    const bucket = buckets[hashIdx];
    const found = bucket.find(e => e.key === inputKey);
    
    if (found) {
      setInfoPanel({
        title: "Search Successful",
        description: `Found key "${inputKey}" in bucket ${hashIdx} with value "${found.value}".`,
        timeComplexity: "O(1) avg",
      });
    } else {
      setInfoPanel({
        title: "Search Failed",
        description: `Key "${inputKey}" not found in bucket ${hashIdx}.`,
        timeComplexity: "O(1) avg",
      });
    }
    
    setHashingInfo(null);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8 overflow-y-auto">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-orange sketch-border-orange inline-block px-6 py-2 bg-white transform -rotate-2">
          Hash Map
        </h2>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-12 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Key (String)</label>
          <input 
            type="text" 
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            disabled={isAnimating}
            className="w-24 px-3 py-2 sketch-border-orange outline-none focus:bg-orange-50 transition-colors text-center font-hand text-xl"
            placeholder="e.g. cat"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Value</label>
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isAnimating}
            className="w-24 px-3 py-2 sketch-border-orange outline-none focus:bg-orange-50 transition-colors text-center font-hand text-xl"
            placeholder="e.g. 5"
          />
        </div>

        <button onClick={handleInsert} disabled={isAnimating || !inputKey || !inputValue} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-4 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Plus size={18} /> Insert/Update
        </button>
        
        <button onClick={handleSearch} disabled={isAnimating || !inputKey} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Search size={18} /> Search
        </button>
      </div>

      {/* Hash Animation Area */}
      <div className="h-20 mb-8 flex items-center justify-center w-full">
        <AnimatePresence>
          {hashingInfo && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="text-2xl font-hand sketch-border-blue px-6 py-2 bg-blue-50 text-dsa-blue flex items-center gap-4 shadow-md"
            >
              <span>hash("{hashingInfo.key}")</span>
              <ArrowRight />
              <span className="font-bold">{hashingInfo.hash}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hash Map Canvas */}
      <div className="flex-1 flex justify-center w-full max-w-5xl gap-4 flex-wrap pb-12">
        {buckets.map((bucket, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            {/* Bucket Label */}
            <div className="font-mono text-foreground/50 font-bold bg-white px-2 rounded">Bucket {idx}</div>
            
            {/* Bucket Container */}
            <div className="w-32 min-h-[200px] sketch-border-orange border-t-0 rounded-t-none bg-foreground/5 p-2 flex flex-col justify-end gap-2 relative border-x-4 border-b-4 border-foreground/80">
              <AnimatePresence>
                {bucket.map((entry) => (
                  <motion.div
                    key={entry.key}
                    layout
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="w-full sketch-border bg-white shadow-sm p-2 flex flex-col items-center text-center group relative z-10"
                  >
                    <div className="text-xs text-foreground/50 uppercase font-bold">Key</div>
                    <div className="font-hand font-bold text-dsa-blue mb-1 truncate w-full" title={entry.key}>{entry.key}</div>
                    <div className="w-full h-px bg-foreground/10 my-1"></div>
                    <div className="text-xs text-foreground/50 uppercase font-bold">Value</div>
                    <div className="font-hand font-bold text-dsa-red truncate w-full" title={entry.value}>{entry.value}</div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {bucket.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-foreground/20 font-hand text-lg">
                  Empty
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
