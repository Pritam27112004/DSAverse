"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDSAStore } from "@/store/useDSAStore";
import { Play } from "lucide-react";

export default function BacktrackingVisualizer() {
  const [n, setN] = useState(4);
  const [board, setBoard] = useState<number[][]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [evaluating, setEvaluating] = useState<{r: number, c: number} | null>(null);
  const [attackLines, setAttackLines] = useState<{r: number, c: number}[]>([]);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const initBoard = (size: number) => {
    return Array(size).fill(0).map(() => Array(size).fill(0));
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  // Initialize board on first load
  useState(() => {
    setBoard(initBoard(4));
  });

  const handleNChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newN = parseInt(e.target.value);
    setN(newN);
    setBoard(initBoard(newN));
  };

  const getAttackLines = (b: number[][], r: number, c: number) => {
    const lines = [];
    for (let i = 0; i < n; i++) {
      if (b[r][i] === 1 && i !== c) lines.push({r, c: i});
      if (b[i][c] === 1 && i !== r) lines.push({r: i, c});
    }
    // Diagonals
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (b[i][j] === 1 && (i !== r || j !== c)) {
          if (Math.abs(i - r) === Math.abs(j - c)) {
            lines.push({r: i, c: j});
          }
        }
      }
    }
    return lines;
  };

  const isSafe = async (b: number[][], r: number, c: number) => {
    setEvaluating({r, c});
    setInfoPanel({
      title: "Evaluating",
      description: `Checking if Queen can be placed at row ${r}, col ${c}.`,
    });
    
    // Temporarily place to show evaluation
    b[r][c] = 2; // 2 = evaluating
    setBoard([...b.map(row => [...row])]);
    await sleep(400);

    const attacks = getAttackLines(b, r, c);
    
    if (attacks.length > 0) {
      setAttackLines(attacks);
      setInfoPanel({
        title: "Conflict Detected!",
        description: `Queen at (${r}, ${c}) is under attack! Backtracking...`,
      });
      await sleep(600);
      setAttackLines([]);
      b[r][c] = 0;
      setBoard([...b.map(row => [...row])]);
      return false;
    }

    setInfoPanel({
      title: "Safe Placement",
      description: `Position (${r}, ${c}) is safe. Placing Queen.`,
    });
    b[r][c] = 1;
    setBoard([...b.map(row => [...row])]);
    await sleep(400);
    return true;
  };

  const solveNQueens = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    let currentBoard = initBoard(n);
    setBoard(currentBoard);
    
    setInfoPanel({
      title: "N-Queens Backtracking",
      description: "Placing queens column by column. If we hit a dead end, we backtrack and move the previous queen.",
      timeComplexity: "O(N!)",
      spaceComplexity: "O(N)"
    });

    const solve = async (col: number): Promise<boolean> => {
      if (col >= n) return true;

      for (let i = 0; i < n; i++) {
        if (await isSafe(currentBoard, i, col)) {
          if (await solve(col + 1)) return true;
          
          setInfoPanel({
            title: "Backtracking",
            description: `Future path failed. Removing Queen from (${i}, ${col}) and trying next row.`,
          });
          currentBoard[i][col] = 0;
          setBoard([...currentBoard.map(row => [...row])]);
          await sleep(400);
        }
      }
      return false;
    };

    const success = await solve(0);
    
    if (success) {
      setInfoPanel({
        title: "Solution Found",
        description: `Successfully placed all ${n} queens on the board!`,
      });
    }
    
    setEvaluating(null);
    setAttackLines([]);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8 overflow-y-auto">
      <div className="mb-8 w-full text-left max-w-4xl">
        <h2 className="text-4xl font-hand text-dsa-red sketch-border-red inline-block px-6 py-2 bg-white transform rotate-2">
          Backtracking
        </h2>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">Board Size (N)</label>
          <select 
            value={n}
            onChange={handleNChange}
            disabled={isAnimating}
            className="px-3 py-2 sketch-border outline-none focus:bg-red-50 transition-colors font-hand text-xl disabled:opacity-50 cursor-pointer bg-white"
          >
            <option value="4">4 x 4</option>
            <option value="5">5 x 5</option>
            <option value="6">6 x 6</option>
            <option value="8">8 x 8</option>
          </select>
        </div>

        <button onClick={solveNQueens} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-4 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
          <Play size={18} /> Solve N-Queens
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center w-full min-h-[400px]">
        <div className="bg-white p-4 sketch-border shadow-md">
          <div className="grid gap-1 border-4 border-foreground p-1 bg-foreground/10" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {board.map((row, r) => 
              row.map((cell, c) => {
                const isLight = (r + c) % 2 === 0;
                let bgClass = isLight ? "bg-white" : "bg-foreground/10";
                
                const isAttacking = attackLines.some(al => al.r === r && al.c === c);
                const isEval = evaluating?.r === r && evaluating?.c === c;
                
                if (isAttacking) bgClass = "bg-dsa-red/40 animate-pulse";
                else if (isEval) bgClass = "bg-dsa-yellow/40";
                
                // Adjust cell size based on N to fit on screen
                const sizeClass = n > 6 ? "w-10 h-10 sm:w-14 sm:h-14" : "w-16 h-16 sm:w-20 sm:h-20";
                const textClass = n > 6 ? "text-2xl sm:text-4xl" : "text-4xl sm:text-5xl";
                
                return (
                  <div key={`${r}-${c}`} className={`${sizeClass} ${bgClass} flex items-center justify-center transition-colors duration-300 relative`}>
                    <AnimatePresence>
                      {cell !== 0 && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className={`absolute ${textClass} ${cell === 2 ? 'text-dsa-orange opacity-50' : 'text-foreground'}`}
                        >
                          ♛
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
