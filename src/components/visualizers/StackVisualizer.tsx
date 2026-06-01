"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { ArrowDown, ArrowUp, Eye, Ruler, AlertCircle } from "lucide-react";

const genId = () => Math.random().toString(36).substring(2, 9);

type StackElement = {
  id: string;
  value: number;
  highlight?: boolean;
};

export default function StackVisualizer() {
  const [stack, setStack] = useState<StackElement[]>([
    { id: genId(), value: 10 },
    { id: genId(), value: 20 },
  ]); // stack[0] is bottom, stack[length-1] is top
  
  const [inputValue, setInputValue] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const handlePush = () => {
    if (!inputValue || isAnimating) return;
    const val = parseInt(inputValue);
    setStack([...stack, { id: genId(), value: val }]);
    setInfoPanel({
      title: "Push",
      description: `Pushed ${val} onto the top of the stack.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
    setInputValue("");
  };

  const handlePop = () => {
    if (stack.length === 0 || isAnimating) {
      setInfoPanel({
        title: "Stack Underflow",
        description: "Cannot pop from an empty stack!",
        timeComplexity: "-",
        spaceComplexity: "-"
      });
      return;
    }
    const poppedValue = stack[stack.length - 1].value;
    setStack(stack.slice(0, -1));
    setInfoPanel({
      title: "Pop",
      description: `Popped ${poppedValue} from the top of the stack.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  const handlePeek = async () => {
    if (stack.length === 0 || isAnimating) {
      setInfoPanel({
        title: "Peek",
        description: "Stack is empty. Nothing to peek.",
      });
      return;
    }
    setIsAnimating(true);
    const topIndex = stack.length - 1;
    const topValue = stack[topIndex].value;
    
    setInfoPanel({
      title: "Peek",
      description: `The element at the top of the stack is ${topValue}. The stack is not modified.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });

    setStack(prev => prev.map((el, i) => i === topIndex ? { ...el, highlight: true } : el));
    
    setTimeout(() => {
      setStack(prev => prev.map(el => ({ ...el, highlight: false })));
      setIsAnimating(false);
    }, 1500);
  };

  const handleSize = () => {
    setInfoPanel({
      title: "Size",
      description: `The stack currently has ${stack.length} elements.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  const handleIsEmpty = () => {
    setInfoPanel({
      title: "Is Empty?",
      description: stack.length === 0 ? "Yes, the stack is empty." : `No, the stack has ${stack.length} elements.`,
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)"
    });
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      {/* Title */}
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-red sketch-border inline-block px-6 py-2 bg-white transform rotate-1">
          Stack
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
            className="w-24 px-3 py-2 sketch-border-red outline-none focus:bg-red-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            placeholder="e.g. 5"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handlePush();
            }}
          />
        </div>

        <button onClick={handlePush} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-4 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <ArrowDown size={18} /> Push
        </button>
        
        <button onClick={handlePop} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <ArrowUp size={18} /> Pop
        </button>

        <div className="h-10 w-px bg-foreground/20 mx-2 hidden sm:block"></div>

        <button onClick={handlePeek} disabled={isAnimating} className="bg-dsa-purple/10 text-dsa-purple border-2 border-dsa-purple px-4 py-2 sketch-border hover:bg-dsa-purple hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Eye size={18} /> Peek
        </button>
        
        <button onClick={handleSize} disabled={isAnimating} className="bg-dsa-orange/10 text-dsa-orange border-2 border-dsa-orange px-4 py-2 sketch-border hover:bg-dsa-orange hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <Ruler size={18} /> Size
        </button>

        <button onClick={handleIsEmpty} disabled={isAnimating} className="bg-dsa-green/10 text-dsa-green border-2 border-dsa-green px-4 py-2 sketch-border hover:bg-dsa-green hover:text-white transition-colors flex items-center gap-1 font-bold disabled:opacity-50">
          <AlertCircle size={18} /> Is Empty
        </button>
      </div>

      {/* Stack Canvas */}
      <div className="flex-1 flex items-end justify-center w-full min-h-[400px]">
        {/* Stack Container */}
        <div className="w-48 border-b-4 border-x-4 border-foreground/80 sketch-border-red rounded-t-none h-[400px] bg-foreground/5 p-4 flex flex-col-reverse justify-start items-center gap-2 relative">
          <span className="absolute -left-20 top-1/2 -translate-y-1/2 font-hand text-foreground/40 text-xl -rotate-90">LIFO</span>
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-hand font-bold text-dsa-red text-xl whitespace-nowrap">Bottom</span>
          
          <AnimatePresence>
            {stack.map((item, index) => {
              const isTop = index === stack.length - 1;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -100, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    backgroundColor: item.highlight ? "var(--dsa-yellow)" : "white"
                  }}
                  exit={{ opacity: 0, y: -100, scale: 0.8 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                  className="w-full relative group"
                >
                  <div className="w-full h-16 sketch-border-red flex items-center justify-center text-2xl font-hand font-bold shadow-[0_4px_0_0_rgba(239,68,68,0.2)] transition-colors duration-300 relative z-10">
                    {item.value}
                  </div>
                  {isTop && (
                    <div className="absolute -right-20 top-1/2 -translate-y-1/2 font-hand text-dsa-red font-bold text-lg flex items-center gap-1">
                      <span>← Top</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          {stack.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="font-hand text-foreground/30 text-2xl">Empty</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
