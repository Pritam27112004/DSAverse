"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Plus, Trash2 } from "lucide-react";

export default function SetVisualizer() {
  const [setElements, setSetElements] = useState<Set<string>>(new Set(["apple", "banana"]));
  const [inputValue, setInputValue] = useState("");
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handleAdd = () => {
    if (!inputValue) return;
    const newSet = new Set(setElements);
    const existed = newSet.has(inputValue);
    newSet.add(inputValue);
    setSetElements(newSet);
    
    if (existed) {
      setInfoPanel({
        title: "Add (Duplicate)",
        description: `"${inputValue}" is already in the set. Sets only store unique elements, so no change occurred.`,
      });
    } else {
      setInfoPanel({
        title: "Add",
        description: `Added "${inputValue}" to the set.`,
      });
    }
    setInputValue("");
  };

  const handleRemove = () => {
    if (!inputValue) return;
    const newSet = new Set(setElements);
    const existed = newSet.has(inputValue);
    newSet.delete(inputValue);
    setSetElements(newSet);
    
    if (existed) {
      setInfoPanel({
        title: "Remove",
        description: `Removed "${inputValue}" from the set.`,
      });
    } else {
      setInfoPanel({
        title: "Remove (Not Found)",
        description: `"${inputValue}" was not found in the set.`,
      });
    }
    setInputValue("");
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-blue sketch-border-blue inline-block px-6 py-2 bg-white transform rotate-2">
          Set
        </h2>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-16 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Value</label>
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-32 px-3 py-2 sketch-border-blue outline-none focus:bg-blue-50 transition-colors text-center font-hand text-xl"
            placeholder="e.g. apple"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
            }}
          />
        </div>

        <button onClick={handleAdd} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-4 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold">
          <Plus size={18} /> Add
        </button>
        
        <button onClick={handleRemove} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-4 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold">
          <Trash2 size={18} /> Remove
        </button>
      </div>

      {/* Set Canvas */}
      <div className="flex-1 flex items-center justify-center w-full min-h-[300px]">
        <div className="w-[500px] h-[500px] rounded-full border-4 border-dsa-blue/30 bg-blue-50/20 flex flex-wrap items-center justify-center gap-4 p-12 relative overflow-hidden shadow-inner sketch-border">
          <span className="absolute top-8 left-1/2 -translate-x-1/2 font-hand text-2xl text-dsa-blue/50 font-bold">Set Elements</span>
          
          <AnimatePresence>
            {Array.from(setElements).map((item) => (
              <motion.div
                key={item}
                layout
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="px-6 py-3 sketch-border-blue bg-white text-dsa-blue font-hand text-2xl font-bold shadow-[2px_2px_0_0_rgba(37,99,235,0.2)]"
              >
                {item}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {setElements.size === 0 && (
            <div className="text-foreground/30 font-hand text-2xl mt-12">Empty Set</div>
          )}
        </div>
      </div>
    </div>
  );
}
