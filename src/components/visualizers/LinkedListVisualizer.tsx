"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Plus, Trash2, ArrowRight } from "lucide-react";

const genId = () => Math.random().toString(36).substring(2, 9);

type NodeElement = {
  id: string;
  value: number;
  highlight?: boolean;
};

export default function LinkedListVisualizer() {
  const [list, setList] = useState<NodeElement[]>([
    { id: genId(), value: 10 },
    { id: genId(), value: 20 },
    { id: genId(), value: 30 },
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handleInsertHead = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setList([{ id: genId(), value: val }, ...list]);
    setInfoPanel({
      title: "Insert Head",
      description: `Created a new node with value ${val} and pointed its next pointer to the current head. Updated the head pointer.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handleInsertTail = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setList([...list, { id: genId(), value: val }]);
    setInfoPanel({
      title: "Insert Tail",
      description: `Created a new node with value ${val}. Traversed to the end (or used a tail pointer) and pointed the last node's next to this new node.`,
      timeComplexity: "O(n) without tail ptr, O(1) with tail ptr",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handleDeleteHead = () => {
    if (list.length === 0 || isAnimating) return;
    setList(list.slice(1));
    setInfoPanel({
      title: "Delete Head",
      description: "Updated the head pointer to point to the second node. The first node is removed.",
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  const handleDeleteTail = () => {
    if (list.length === 0 || isAnimating) return;
    setList(list.slice(0, -1));
    setInfoPanel({
      title: "Delete Tail",
      description: "Traversed to the second-to-last node and updated its next pointer to null.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });
  };

  const handleTraverse = async () => {
    if (list.length === 0 || isAnimating) return;
    setIsAnimating(true);
    
    setInfoPanel({
      title: "Traverse",
      description: `Traversing the linked list by following the next pointers from head to tail.`,
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)"
    });

    for (let i = 0; i < list.length; i++) {
      setList(prev => prev.map((el, idx) => idx === i ? { ...el, highlight: true } : el));
      await new Promise(r => setTimeout(r, 600));
      setList(prev => prev.map((el, idx) => idx === i ? { ...el, highlight: false } : el));
    }
    
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-purple sketch-border-purple inline-block px-6 py-2 bg-white transform rotate-1">
          Linked List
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
            className="w-24 px-3 py-2 sketch-border-purple outline-none focus:bg-purple-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            placeholder="e.g. 5"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleInsertTail();
            }}
          />
        </div>

        <div className="flex gap-2">
          <button onClick={handleInsertHead} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-3 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Plus size={16} /> Head
          </button>
          <button onClick={handleInsertTail} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-3 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Plus size={16} /> Tail
          </button>
        </div>
        
        <div className="h-10 w-px bg-foreground/20 mx-2 hidden sm:block"></div>

        <div className="flex gap-2">
          <button onClick={handleDeleteHead} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-3 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Trash2 size={16} /> Head
          </button>
          <button onClick={handleDeleteTail} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-3 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
            <Trash2 size={16} /> Tail
          </button>
        </div>

        <div className="h-10 w-px bg-foreground/20 mx-2 hidden md:block"></div>

        <button onClick={handleTraverse} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <ArrowRight size={16} /> Traverse
        </button>
      </div>

      {/* Canvas */}
      <div className="flex-1 flex items-center justify-center w-full min-h-[300px] overflow-x-auto px-12">
        <div className="flex flex-row items-center p-12 min-w-max relative w-full justify-center">
          
          <AnimatePresence mode="popLayout">
            {list.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-hand text-foreground/40 text-2xl flex flex-col items-center">
                <span>Head ➔ null</span>
                <span className="text-sm mt-2">List is empty</span>
              </motion.div>
            )}

            {list.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center text-dsa-purple font-hand font-bold text-xl mr-4 shrink-0"
              >
                Head <ArrowRight size={24} className="ml-2" />
              </motion.div>
            )}

            {list.map((item, index) => {
              const isLast = index === list.length - 1;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.5, y: -50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.5, y: 50 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="flex items-center shrink-0"
                >
                  <div 
                    className="flex flex-row sketch-border-purple shadow-[4px_4px_0_0_rgba(147,51,234,0.2)] bg-white transition-colors duration-300"
                    style={{ backgroundColor: item.highlight ? "var(--dsa-yellow)" : "white" }}
                  >
                    <div className="w-16 h-16 flex items-center justify-center text-2xl font-hand font-bold border-r-2 border-foreground">
                      {item.value}
                    </div>
                    <div className="w-8 h-16 flex items-center justify-center text-foreground/40">
                      •
                    </div>
                  </div>
                  
                  {!isLast ? (
                    <div className="w-12 h-1 bg-dsa-purple/40 relative mx-1">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-4 border-y-transparent border-l-[8px] border-l-dsa-purple/40"></div>
                    </div>
                  ) : (
                    <div className="flex items-center ml-2 text-foreground/40 font-hand text-xl">
                      <ArrowRight size={20} className="mr-1" /> null
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
