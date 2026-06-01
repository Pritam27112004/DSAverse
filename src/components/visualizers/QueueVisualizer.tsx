"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { ArrowRight, Eye } from "lucide-react";

const genId = () => Math.random().toString(36).substring(2, 9);

type QueueElement = {
  id: string;
  value: number;
  highlight?: boolean;
};

export default function QueueVisualizer() {
  const [queue, setQueue] = useState<QueueElement[]>([
    { id: genId(), value: 10 },
    { id: genId(), value: 20 },
    { id: genId(), value: 30 },
  ]); // queue[0] is front, queue[length-1] is rear
  
  const [inputValue, setInputValue] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handleEnqueue = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setQueue([...queue, { id: genId(), value: val }]);
    setInfoPanel({
      title: "Enqueue",
      description: `Added ${val} to the rear of the queue.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handleDequeue = () => {
    if (queue.length === 0 || isAnimating) {
      setInfoPanel({
        title: "Queue Underflow",
        description: "Cannot dequeue from an empty queue!",
      });
      return;
    }
    const dequeuedValue = queue[0].value;
    setQueue(queue.slice(1));
    setInfoPanel({
      title: "Dequeue",
      description: `Removed ${dequeuedValue} from the front of the queue.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  const handleFront = async () => {
    if (queue.length === 0 || isAnimating) return;
    setIsAnimating(true);
    const frontValue = queue[0].value;
    
    setInfoPanel({
      title: "Front",
      description: `The element at the front of the queue is ${frontValue}.`,
      timeComplexity: "O(1)"
    });

    setQueue(prev => prev.map((el, i) => i === 0 ? { ...el, highlight: true } : el));
    
    setTimeout(() => {
      setQueue(prev => prev.map(el => ({ ...el, highlight: false })));
      setIsAnimating(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-green sketch-border-green inline-block px-6 py-2 bg-white transform -rotate-1">
          Queue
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
            className="w-24 px-3 py-2 sketch-border-green outline-none focus:bg-green-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            placeholder="e.g. 5"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEnqueue();
            }}
          />
        </div>

        <button onClick={handleEnqueue} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-4 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <ArrowRight size={18} /> Enqueue
        </button>
        
        <button onClick={handleDequeue} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          Dequeue <ArrowRight size={18} />
        </button>

        <div className="h-10 w-px bg-foreground/20 mx-2 hidden sm:block"></div>

        <button onClick={handleFront} disabled={isAnimating} className="bg-dsa-purple/10 text-dsa-purple border-2 border-dsa-purple px-4 py-2 sketch-border hover:bg-dsa-purple hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Eye size={18} /> Front
        </button>
      </div>

      {/* Queue Canvas */}
      <div className="flex-1 flex items-center justify-center w-full min-h-[300px] px-24">
        {/* Queue Container */}
        <div className="flex flex-row items-center border-y-4 border-foreground/80 h-32 bg-foreground/5 px-8 relative max-w-full min-w-[300px]">
          <span className="absolute left-1/2 -top-10 -translate-x-1/2 font-hand text-foreground/40 text-xl">FIFO (First-In-First-Out)</span>
          <span className="absolute -left-20 font-hand font-bold text-dsa-blue text-xl whitespace-nowrap">← Front</span>
          <span className="absolute -right-20 font-hand font-bold text-dsa-green text-xl whitespace-nowrap">Rear ←</span>
          
          <div className="flex flex-row gap-4">
            <AnimatePresence mode="popLayout">
              {queue.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0, 
                    scale: 1,
                    backgroundColor: item.highlight ? "var(--dsa-yellow)" : "white"
                  }}
                  exit={{ opacity: 0, x: -100, scale: 0.8 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className="w-16 h-16 sketch-border-green flex items-center justify-center text-2xl font-hand font-bold shadow-[0_4px_0_0_rgba(34,197,94,0.2)] transition-colors duration-300 relative z-10 shrink-0"
                >
                  {item.value}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {queue.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="font-hand text-foreground/30 text-2xl">Empty</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
