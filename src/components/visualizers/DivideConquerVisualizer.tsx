"use client";

import { useState, useCallback, useRef } from "react";
import { ReactFlow, Background, Controls, Node, Edge, BackgroundVariant, applyNodeChanges, NodeChange, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play, RotateCcw } from "lucide-react";

function VisualizerInner() {
  const defaultArray = [38, 27, 43, 3, 9, 82, 10];
  
  const [algo, setAlgo] = useState("merge");
  const [array, setArray] = useState([...defaultArray]);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  // Stats
  const [depth, setDepth] = useState(0);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [merges, setMerges] = useState(0);
  const maxDepthRef = useRef(0);
  
  // Explanation Panel
  const [explanation, setExplanation] = useState<{step: string, reason: string} | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const resetState = () => {
    setNodes([]);
    setEdges([]);
    setDepth(0);
    setComparisons(0);
    setSwaps(0);
    setMerges(0);
    setExplanation(null);
    maxDepthRef.current = 0;
  };

  const handleAlgoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAlgo(e.target.value);
    resetState();
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  let idCounter = 0;

  const addNode = (id: string, x: number, y: number, label: string, parentId: string | null, extraClass = "") => {
    setNodes(prev => [...prev, {
      id, position: {x,y}, data: {label}, 
      className: `sketch-border font-hand font-bold text-lg min-w-[60px] text-center p-2 shadow-sm transition-all duration-500 ${extraClass}`
    }]);
    if (parentId) {
      setEdges(prev => [...prev, {
        id: `e-${parentId}-${id}`, source: parentId, target: id,
        animated: true, style: { strokeWidth: 2, stroke: "#171717" }
      }]);
    }
  };

  const updateNode = (id: string, newLabel: string, newClass: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { 
      ...n, 
      data: {label: newLabel}, 
      className: `sketch-border font-hand font-bold text-lg min-w-[60px] text-center p-2 shadow-sm transition-all duration-500 ${newClass}` 
    } : n));
  };

  const removeNodeAndEdges = (id1: string, id2: string) => {
    setNodes(prev => prev.filter(n => n.id !== id1 && n.id !== id2));
    setEdges(prev => prev.filter(e => e.target !== id1 && e.target !== id2));
  };

  const formatArr = (arr: number[]) => `[${arr.join(",")}]`;

  // --- MERGE SORT LOGIC ---
  const mergeSortTree = async (arr: number[], x: number, y: number, level: number, parentId: string | null): Promise<{id: string, arr: number[]}> => {
    const id = `node-${idCounter++}`;
    
    if (level > maxDepthRef.current) {
      maxDepthRef.current = level;
      setDepth(level);
    }

    setExplanation({
      step: `Dividing ${formatArr(arr)}`,
      reason: "Merge Sort recursively divides arrays in half until the size is 1."
    });
    
    addNode(id, x, y, formatArr(arr), parentId, 'bg-white text-dsa-blue sketch-border-blue');
    await sleep(800);

    if (arr.length <= 1) {
      updateNode(id, formatArr(arr), 'bg-white text-dsa-purple sketch-border-purple border-dashed');
      await sleep(400);
      return {id, arr};
    }

    const mid = Math.floor(arr.length / 2);
    const leftArr = arr.slice(0, mid);
    const rightArr = arr.slice(mid);

    const dx = 180 / Math.pow(1.3, level);

    const leftRes = await mergeSortTree(leftArr, x - dx, y + 100, level + 1, id);
    const rightRes = await mergeSortTree(rightArr, x + dx, y + 100, level + 1, id);

    setExplanation({
      step: `Merging ${formatArr(leftRes.arr)} and ${formatArr(rightRes.arr)}`,
      reason: "Comparing elements one by one to build a sorted combined array."
    });
    await sleep(800);

    let merged = [];
    let i = 0, j = 0;
    while (i < leftRes.arr.length && j < rightRes.arr.length) {
      setComparisons(c => c + 1);
      if (leftRes.arr[i] <= rightRes.arr[j]) {
        merged.push(leftRes.arr[i]);
        i++;
      } else {
        merged.push(rightRes.arr[j]);
        j++;
      }
    }
    while (i < leftRes.arr.length) merged.push(leftRes.arr[i++]);
    while (j < rightRes.arr.length) merged.push(rightRes.arr[j++]);
    
    setMerges(m => m + 1);

    // Collapse upward
    updateNode(id, formatArr(merged), 'bg-dsa-green text-white sketch-border-green');
    removeNodeAndEdges(leftRes.id, rightRes.id);
    await sleep(800);

    return {id, arr: merged};
  };

  // --- QUICK SORT LOGIC ---
  const quickSortTree = async (arr: number[], x: number, y: number, level: number, parentId: string | null): Promise<{id: string, arr: number[]}> => {
    const id = `node-${idCounter++}`;
    
    if (level > maxDepthRef.current) {
      maxDepthRef.current = level;
      setDepth(level);
    }

    if (arr.length <= 1) {
      setExplanation({
        step: `Base Case`,
        reason: `Array size is ${arr.length}. It is already sorted.`
      });
      addNode(id, x, y, formatArr(arr), parentId, arr.length === 0 ? 'opacity-50 bg-foreground/5' : 'bg-white text-dsa-purple sketch-border-purple border-dashed');
      await sleep(800);
      return {id, arr};
    }

    const pivot = arr[arr.length - 1]; 
    const withoutPivot = arr.slice(0, arr.length - 1);
    
    setExplanation({
      step: `Partitioning around Pivot ${pivot}`,
      reason: "Elements smaller than pivot move left. Elements larger move right."
    });

    const leftArr = [];
    const rightArr = [];
    for(let v of withoutPivot) {
      setComparisons(c => c + 1);
      if (v < pivot) leftArr.push(v);
      else rightArr.push(v);
      setSwaps(s => s + 1); 
    }

    addNode(id, x, y, `[${withoutPivot.join(",")}] | Pivot: ${pivot}`, parentId, 'bg-dsa-yellow/20 sketch-border-orange');
    await sleep(1000);

    const dx = 200 / Math.pow(1.3, level);

    const leftRes = await quickSortTree(leftArr, x - dx, y + 100, level + 1, id);
    const rightRes = await quickSortTree(rightArr, x + dx, y + 100, level + 1, id);

    const merged = [...leftRes.arr, pivot, ...rightRes.arr];

    setExplanation({
      step: `Resolving Node`,
      reason: `Left ${formatArr(leftRes.arr)} + Pivot ${pivot} + Right ${formatArr(rightRes.arr)}`
    });
    await sleep(800);

    // Collapse Upward
    updateNode(id, formatArr(merged), 'bg-dsa-green text-white sketch-border-green');
    removeNodeAndEdges(leftRes.id, rightRes.id);
    await sleep(800);

    return {id, arr: merged};
  };

  const handleStartSort = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    resetState();
    
    if (algo === "merge") {
      await mergeSortTree([...array], 0, 50, 0, null);
    } else if (algo === "quick") {
      await quickSortTree([...array], 0, 50, 0, null);
    }
    
    setExplanation({
      step: "Sorted!",
      reason: "The array is completely sorted and the tree has collapsed back to the root."
    });
    
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      
      {/* Top Header / Nav */}
      <div className="flex items-center justify-between p-6 border-b-4 border-foreground/20 bg-white">
        <h2 className="text-3xl font-hand text-dsa-red sketch-border-red inline-block px-4 py-1 transform rotate-1">
          Divide & Conquer
        </h2>
        
        <div className="flex gap-4 items-center">
          <select 
            value={algo}
            onChange={handleAlgoChange}
            disabled={isAnimating}
            className="px-3 py-2 sketch-border outline-none focus:bg-red-50 transition-colors font-hand text-xl disabled:opacity-50 cursor-pointer bg-white"
          >
            <option value="merge">Merge Sort</option>
            <option value="quick">Quick Sort</option>
          </select>
          
          <button onClick={handleStartSort} disabled={isAnimating} className="bg-dsa-red/10 text-dsa-red border-2 border-dsa-red px-4 py-2 sketch-border hover:bg-dsa-red hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
            <Play size={18} /> Start Animation
          </button>

          <button onClick={resetState} disabled={isAnimating} className="bg-foreground/5 text-foreground/80 border-2 border-foreground/20 px-4 py-2 sketch-border hover:bg-foreground/10 transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
            <RotateCcw size={18} /> Reset
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: React Flow Canvas */}
        <div className="flex-1 relative border-r-4 border-foreground/20 bg-background/50 dot-pattern">
          {nodes.length === 0 && !isAnimating && (
            <div className="absolute inset-0 flex items-center justify-center font-hand text-2xl text-foreground/40 z-10">
              Click "Start Animation" to build the tree.
            </div>
          )}
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            proOptions={{ hideAttribution: true }}
            nodesDraggable={true}
          >
            <Background color="#EF4444" gap={20} size={1} variant={BackgroundVariant.Dots} />
            <Controls />
          </ReactFlow>
        </div>
        
        {/* Right Panel: Explanation */}
        <div className="w-[350px] bg-white p-6 overflow-y-auto flex flex-col gap-6 shadow-[-4px_0_15px_rgba(0,0,0,0.05)] z-20">
           
           <div className="flex flex-col gap-2">
             <div className="text-sm font-bold text-foreground/40 uppercase tracking-wider">Input Array</div>
             <div className="font-hand text-2xl sketch-border p-3 text-center bg-foreground/5">{formatArr(array)}</div>
           </div>

           <div className="flex-1">
             {explanation && (
               <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-500">
                 <div className="flex flex-col gap-1">
                   <div className="text-sm font-bold text-dsa-blue uppercase tracking-wider">Current Step</div>
                   <div className="font-hand text-xl bg-dsa-blue/10 p-3 sketch-border-blue border-l-4 border-l-dsa-blue">
                     {explanation.step}
                   </div>
                 </div>
                 
                 <div className="flex flex-col gap-1 mt-4">
                   <div className="text-sm font-bold text-dsa-orange uppercase tracking-wider">Reasoning</div>
                   <div className="font-hand text-lg text-foreground/80 leading-relaxed bg-dsa-orange/5 p-3 sketch-border-orange">
                     {explanation.reason}
                   </div>
                 </div>
               </div>
             )}
           </div>

        </div>
      </div>
      
      {/* Bottom Panel: Stats */}
      <div className="h-16 bg-white border-t-4 border-foreground/20 flex items-center justify-center sm:justify-start px-8 gap-6 sm:gap-12 font-hand text-lg sm:text-xl font-bold shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-20">
         <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
           <span className="text-foreground/50 text-xs sm:text-base uppercase">Recursion Depth:</span>
           <span className="text-dsa-purple">{depth}</span>
         </div>
         <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
           <span className="text-foreground/50 text-xs sm:text-base uppercase">Comparisons:</span>
           <span className="text-dsa-blue">{comparisons}</span>
         </div>
         <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
           <span className="text-foreground/50 text-xs sm:text-base uppercase">Swaps / Moves:</span>
           <span className="text-dsa-red">{swaps}</span>
         </div>
         <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
           <span className="text-foreground/50 text-xs sm:text-base uppercase">Merge Count:</span>
           <span className="text-dsa-green">{merges}</span>
         </div>
      </div>

    </div>
  );
}

export default function DivideConquerVisualizerWrapper() {
  return (
    <ReactFlowProvider>
      <VisualizerInner />
    </ReactFlowProvider>
  )
}
