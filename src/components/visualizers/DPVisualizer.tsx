"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Play } from "lucide-react";

type Item = { w: number, v: number };

export default function DPVisualizer() {
  const items: Item[] = [
    { w: 0, v: 0 }, // dummy
    { w: 1, v: 1 },
    { w: 3, v: 4 },
    { w: 4, v: 5 },
    { w: 5, v: 7 }
  ];
  const capacity = 7;
  const rows = items.length;
  const cols = capacity + 1;

  const initGrid = () => Array(rows).fill(0).map(() => Array(cols).fill(null));
  
  const [grid, setGrid] = useState<number[][]>(initGrid());
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentCell, setCurrentCell] = useState<{r: number, c: number} | null>(null);
  const [checkingCells, setCheckingCells] = useState<{r: number, c: number}[]>([]);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const solveKnapsack = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let dp = Array(rows).fill(0).map(() => Array(cols).fill(0));
    let displayGrid = initGrid();
    setGrid(displayGrid);

    setInfoPanel({
      title: "0/1 Knapsack DP",
      description: "Building the DP table bottom-up. Each cell dp[i][w] stores the max value using a subset of items 1..i and capacity w.",
      timeComplexity: "O(n * W)",
      spaceComplexity: "O(n * W)"
    });

    for (let i = 0; i < rows; i++) {
      for (let w = 0; w < cols; w++) {
        setCurrentCell({r: i, c: w});
        
        if (i === 0 || w === 0) {
          dp[i][w] = 0;
          displayGrid[i][w] = 0;
          setGrid([...displayGrid.map(row => [...row])]);
          await sleep(50);
          continue;
        }

        const itemW = items[i].w;
        const itemV = items[i].v;
        
        if (itemW <= w) {
          setCheckingCells([{r: i-1, c: w}, {r: i-1, c: w - itemW}]);
          
          const excludeVal = dp[i-1][w];
          const includeVal = itemV + dp[i-1][w - itemW];
          
          setInfoPanel({
            title: `Calculating dp[${i}][${w}]`,
            description: `Item ${i} (W:${itemW}, V:${itemV}). Max of Exclude (${excludeVal}) or Include (${itemV} + ${dp[i-1][w - itemW]} = ${includeVal}).`,
          });
          
          await sleep(800);
          
          dp[i][w] = Math.max(excludeVal, includeVal);
        } else {
          setCheckingCells([{r: i-1, c: w}]);
          
          setInfoPanel({
            title: `Calculating dp[${i}][${w}]`,
            description: `Item ${i} (W:${itemW}) > Capacity (${w}). Must exclude. Inheriting ${dp[i-1][w]} from above.`,
          });
          
          await sleep(500);
          
          dp[i][w] = dp[i-1][w];
        }

        displayGrid[i][w] = dp[i][w];
        setGrid([...displayGrid.map(row => [...row])]);
        setCheckingCells([]);
        await sleep(300);
      }
    }

    setInfoPanel({
      title: "Knapsack Solved!",
      description: `The maximum value we can pack is ${dp[rows-1][capacity]}, found in the bottom-right cell!`,
    });

    setCurrentCell(null);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8 overflow-y-auto">
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-yellow sketch-border-yellow inline-block px-6 py-2 bg-white transform -rotate-1">
          Dynamic Programming (0/1 Knapsack)
        </h2>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-center relative z-10 justify-between">
        <div className="flex gap-4">
          <button onClick={solveKnapsack} disabled={isAnimating} className="bg-dsa-yellow/20 text-dsa-orange border-2 border-dsa-orange px-4 py-2 sketch-border hover:bg-dsa-orange hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
            <Play size={18} /> Solve Knapsack
          </button>
        </div>
        
        <div className="flex flex-col items-end hidden sm:flex">
          <span className="font-bold text-sm text-foreground/50 uppercase">Knapsack Capacity: {capacity}</span>
          <div className="flex gap-2 mt-2">
            {items.slice(1).map((it, idx) => (
              <div key={idx} className="flex flex-col items-center bg-foreground/5 p-2 sketch-border">
                <span className="text-xs font-bold text-dsa-blue">W: {it.w}</span>
                <span className="text-xs font-bold text-dsa-green">V: {it.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center w-full min-h-[400px]">
        <div className="bg-white p-6 sketch-border shadow-md overflow-x-auto">
          <div className="flex flex-col gap-1">
            {/* Header row (capacities) */}
            <div className="flex gap-1 ml-16">
              {Array(cols).fill(0).map((_, idx) => (
                <div key={`header-${idx}`} className="w-12 h-8 flex items-center justify-center font-bold font-mono text-dsa-blue/60 text-sm">
                  W={idx}
                </div>
              ))}
            </div>
            
            {grid.map((row, r) => (
              <div key={`row-${r}`} className="flex gap-1 items-center">
                {/* Row Header (items) */}
                <div className="w-14 flex flex-col items-center justify-center font-bold text-xs">
                  {r === 0 ? "0 Items" : (
                    <>
                      <span className="text-foreground/60">Item {r}</span>
                      <span className="text-dsa-green/80 text-[10px]">V:{items[r].v} W:{items[r].w}</span>
                    </>
                  )}
                </div>
                
                {/* Cells */}
                {row.map((cell, c) => {
                  const isCurrent = currentCell?.r === r && currentCell?.c === c;
                  const isChecking = checkingCells.some(cc => cc.r === r && cc.c === c);
                  
                  let cellClass = "bg-foreground/5 border-foreground/20 text-foreground";
                  if (cell !== null) cellClass = "bg-dsa-yellow/20 border-dsa-yellow/50 text-foreground font-bold";
                  if (isChecking) cellClass = "bg-dsa-orange/30 border-dsa-orange scale-105 z-10 font-bold shadow-md";
                  if (isCurrent) cellClass = "bg-dsa-green border-dsa-green text-white scale-110 z-20 font-bold shadow-lg";
                  
                  return (
                    <div key={`${r}-${c}`} className={`w-12 h-12 border-2 flex items-center justify-center font-hand text-xl transition-all duration-300 ${cellClass} sketch-border`}>
                      {cell !== null ? cell : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
