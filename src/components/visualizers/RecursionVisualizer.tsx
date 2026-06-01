"use client";

import { useState, useCallback } from "react";
import { ReactFlow, Background, Controls, Node, Edge, BackgroundVariant, applyNodeChanges, NodeChange } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useDSAStore } from "@/store/useDSAStore";
import { Play } from "lucide-react";

export default function RecursionVisualizer() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [nInput, setNInput] = useState("4");
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);
  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const handleFibonacci = async () => {
    const n = parseInt(nInput);
    if (isNaN(n) || n < 0 || n > 6 || isAnimating) return;
    setIsAnimating(true);
    setNodes([]);
    setEdges([]);

    setInfoPanel({
      title: "Recursion: Fibonacci",
      description: `Calculating fib(${n}). Fib(n) = Fib(n-1) + Fib(n-2). Base cases: Fib(0)=0, Fib(1)=1.`,
      timeComplexity: "O(2^n)",
      spaceComplexity: "O(n)"
    });

    let currentNodes: Node[] = [];
    let currentEdges: Edge[] = [];
    let idCounter = 0;

    const runFib = async (n: number, level: number, x: number, y: number, parentId: string | null): Promise<number> => {
      const id = `node-${idCounter++}`;
      
      const newNode: Node = {
        id,
        position: { x, y },
        data: { label: `fib(${n})` },
        className: "sketch-border-purple bg-white text-dsa-purple font-hand font-bold text-lg min-w-[80px] text-center p-2 shadow-[2px_2px_0_0_#171717] border-2 border-foreground transition-colors duration-300"
      };

      currentNodes = [...currentNodes, newNode];
      
      if (parentId) {
        currentEdges = [...currentEdges, {
          id: `e${parentId}-${id}`,
          source: parentId,
          target: id,
          style: { strokeWidth: 2, stroke: "#171717" },
          animated: true
        }];
      }

      setNodes([...currentNodes]);
      setEdges([...currentEdges]);
      await sleep(800);

      let val;
      if (n <= 1) {
        val = n;
        setInfoPanel({
          title: "Base Case",
          description: `fib(${n}) is a base case, returning ${val}.`,
        });
      } else {
        // Calculate dynamic offset based on depth to prevent overlap
        const dx = 180 / Math.pow(1.6, level);
        const v1 = await runFib(n - 1, level + 1, x - dx, y + 100, id);
        const v2 = await runFib(n - 2, level + 1, x + dx, y + 100, id);
        val = v1 + v2;
        setInfoPanel({
          title: "Return Phase",
          description: `fib(${n}) receiving returned values ${v1} and ${v2}, computing ${val}.`,
        });
      }

      // Update node to show returned value
      currentNodes = currentNodes.map(node => {
        if (node.id === id) {
          return {
            ...node,
            data: { label: `fib(${n}) = ${val}` },
            className: "sketch-border-green bg-dsa-green text-white font-hand font-bold text-lg min-w-[80px] text-center p-2 shadow-[2px_2px_0_0_#171717] border-2 border-foreground transition-colors duration-300"
          };
        }
        return node;
      });
      setNodes([...currentNodes]);
      
      // Stop edge animation once returned
      if (parentId) {
        currentEdges = currentEdges.map(edge => {
          if (edge.target === id) return { ...edge, animated: false, style: { strokeWidth: 3, stroke: "var(--dsa-green)" } };
          return edge;
        });
        setEdges([...currentEdges]);
      }
      
      await sleep(800);
      return val;
    };

    const result = await runFib(n, 0, 0, 50, null);
    
    setInfoPanel({
      title: "Finished",
      description: `The final result for fib(${n}) is ${result}.`,
    });
    
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full items-center p-8">
      <div className="mb-8 w-full text-left max-w-4xl z-10 pointer-events-none">
        <h2 className="text-4xl font-hand text-dsa-purple sketch-border-purple inline-block px-6 py-2 bg-white transform -rotate-2 pointer-events-auto">
          Recursion (Fibonacci)
        </h2>
      </div>

      <div className="flex flex-wrap gap-4 mb-4 sketch-border p-6 bg-white shadow-sm w-full max-w-4xl items-end relative z-10">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-foreground/50 uppercase">fib(n) [max 6]</label>
          <input 
            type="number" 
            min="0" max="6"
            value={nInput}
            onChange={(e) => setNInput(e.target.value)}
            disabled={isAnimating}
            className="w-24 px-3 py-2 sketch-border-purple outline-none focus:bg-purple-50 transition-colors text-center font-hand text-xl disabled:opacity-50"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleFibonacci();
            }}
          />
        </div>

        <button onClick={handleFibonacci} disabled={isAnimating} className="bg-dsa-purple/10 text-dsa-purple border-2 border-dsa-purple px-4 py-2 sketch-border hover:bg-dsa-purple hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
          <Play size={18} /> Build Call Tree
        </button>
      </div>

      <div className="flex-1 w-full relative sketch-border bg-white overflow-hidden shadow-inner max-w-5xl">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          proOptions={{ hideAttribution: true }}
          nodesDraggable={true}
        >
          <Background color="#9333EA" gap={20} size={1} variant={BackgroundVariant.Dots} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
