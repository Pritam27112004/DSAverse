"use client";

import { useState, useCallback, useRef } from "react";
import { ReactFlow, Background, Controls, Node, Edge, BackgroundVariant, applyNodeChanges, NodeChange, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play, RotateCcw } from "lucide-react";

const initialNodes: Node[] = [
  { id: 'A', position: { x: 250, y: 50 }, data: { label: 'A' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'B', position: { x: 150, y: 150 }, data: { label: 'B' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'C', position: { x: 350, y: 150 }, data: { label: 'C' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'D', position: { x: 75, y: 250 }, data: { label: 'D' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'E', position: { x: 200, y: 250 }, data: { label: 'E' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'F', position: { x: 300, y: 250 }, data: { label: 'F' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
  { id: 'G', position: { x: 425, y: 250 }, data: { label: 'G' }, className: 'sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm transition-all duration-300' },
];

const initialEdges: Edge[] = [
  { id: 'e-A-B', source: 'A', target: 'B', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
  { id: 'e-A-C', source: 'A', target: 'C', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
  { id: 'e-B-D', source: 'B', target: 'D', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
  { id: 'e-B-E', source: 'B', target: 'E', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
  { id: 'e-C-F', source: 'C', target: 'F', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
  { id: 'e-C-G', source: 'C', target: 'G', style: { strokeWidth: 2, stroke: "#171717", transition: "all 0.3s" } },
];

// Graph Adjacency List for logical traversal
const adjList: Record<string, string[]> = {
  'A': ['B', 'C'],
  'B': ['D', 'E'],
  'C': ['F', 'G'],
  'D': [],
  'E': [],
  'F': [],
  'G': []
};

function VisualizerInner() {
  const [algo, setAlgo] = useState("bfs");
  const [isAnimating, setIsAnimating] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  
  const [nodes, setNodes] = useState<Node[]>([...initialNodes]);
  const [edges, setEdges] = useState<Edge[]>([...initialEdges]);

  // Visual State Trackers
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);
  const [traversalOrder, setTraversalOrder] = useState<string[]>([]);
  const [queueOrStack, setQueueOrStack] = useState<string[]>([]);
  
  // Stats
  const [depth, setDepth] = useState(0);
  const [nodesExplored, setNodesExplored] = useState(0);
  const [edgesTraversed, setEdgesTraversed] = useState(0);
  
  // Explanation Panel
  const [explanation, setExplanation] = useState<{step: string, reason: string} | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const resetState = () => {
    setNodes([...initialNodes]);
    setEdges([...initialEdges]);
    setVisitedNodes([]);
    setTraversalOrder([]);
    setQueueOrStack([]);
    setDepth(0);
    setNodesExplored(0);
    setEdgesTraversed(0);
    setExplanation(null);
    setShowComparison(false);
  };

  const handleAlgoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAlgo(e.target.value);
    resetState();
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const updateNodeClass = (id: string, newClass: string) => {
    setNodes(prev => prev.map(n => n.id === id ? { 
      ...n, 
      className: `sketch-border font-hand font-bold text-2xl w-16 h-16 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${newClass}` 
    } : n));
  };

  const highlightEdge = (source: string, target: string, active: boolean) => {
    setEdges(prev => prev.map(e => {
      if (e.source === source && e.target === target) {
        return {
          ...e,
          animated: active,
          style: { strokeWidth: active ? 4 : 2, stroke: active ? "var(--dsa-blue)" : "#171717" }
        };
      }
      return e;
    }));
  };

  const runBFS = async () => {
    let visited = new Set<string>();
    let queue = ['A'];
    let order: string[] = [];
    let currentDepth = 0;
    
    setVisitedNodes([]);
    setTraversalOrder([]);
    setQueueOrStack([...queue]);
    
    setExplanation({
      step: `Start Node`,
      reason: "Start = A. A is added to the Queue."
    });
    
    updateNodeClass('A', 'bg-dsa-yellow sketch-border-orange scale-110');
    await sleep(1000);

    visited.add('A');
    setVisitedNodes(Array.from(visited));

    while (queue.length > 0) {
      let current = queue.shift()!;
      setQueueOrStack([...queue]);
      order.push(current);
      setTraversalOrder([...order]);
      setNodesExplored(order.length);

      updateNodeClass(current, 'bg-dsa-green text-white sketch-border-green');
      
      setExplanation({
        step: `Visit ${current}`,
        reason: `BFS is currently visiting node ${current}. All immediate unvisited neighbors will be added to the queue. BFS always explores level by level.`
      });
      await sleep(1000);

      const neighbors = adjList[current];
      for (let neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
          setQueueOrStack([...queue]);
          setEdgesTraversed(e => e + 1);
          
          updateNodeClass(neighbor, 'bg-dsa-yellow sketch-border-orange scale-110');
          highlightEdge(current, neighbor, true);
          
          setExplanation({
            step: `Discover ${neighbor}`,
            reason: `${neighbor} discovered from ${current}. Added to Queue.`
          });
          await sleep(1000);
          
          highlightEdge(current, neighbor, false);
          updateNodeClass(neighbor, 'bg-white'); // Return to normal until visited
        }
      }
      currentDepth++;
      if (currentDepth <= 2) setDepth(currentDepth);
    }

    setExplanation({
      step: `BFS Complete`,
      reason: "All nodes have been discovered level by level!"
    });
  };

  const runDFS = async () => {
    let visited = new Set<string>();
    let stack = ['A'];
    let order: string[] = [];
    let edgeStack: {src: string, tgt: string}[] = [];
    
    setVisitedNodes([]);
    setTraversalOrder([]);
    setQueueOrStack([...stack]);

    setExplanation({
      step: `Start Node`,
      reason: "Start = A. A is added to the Stack."
    });
    
    updateNodeClass('A', 'bg-dsa-yellow sketch-border-orange scale-110');
    await sleep(1000);

    const dfsRecursive = async (node: string, currentDepth: number) => {
      visited.add(node);
      setVisitedNodes(Array.from(visited));
      
      order.push(node);
      setTraversalOrder([...order]);
      setNodesExplored(order.length);
      setDepth(Math.max(currentDepth, depth));

      updateNodeClass(node, 'bg-dsa-green text-white sketch-border-green');
      
      setExplanation({
        step: `Visit ${node}`,
        reason: `DFS goes deep. Visited ${node}. Exploring its first unvisited branch fully before moving elsewhere.`
      });
      await sleep(1000);

      const neighbors = adjList[node];
      let hasUnvisited = false;

      for (let neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          hasUnvisited = true;
          
          stack.push(neighbor);
          setQueueOrStack([...stack]);
          setEdgesTraversed(e => e + 1);
          
          highlightEdge(node, neighbor, true);
          updateNodeClass(neighbor, 'bg-dsa-yellow sketch-border-orange scale-110');
          edgeStack.push({src: node, tgt: neighbor});
          
          setExplanation({
            step: `Go Deep to ${neighbor}`,
            reason: `Pushing ${neighbor} to Stack and traversing down the branch.`
          });
          await sleep(1000);
          
          highlightEdge(node, neighbor, false);
          
          await dfsRecursive(neighbor, currentDepth + 1);
          
          // Backtrack
          stack.pop();
          setQueueOrStack([...stack]);
          
          setExplanation({
            step: `Backtracking to ${node}`,
            reason: `No more unvisited neighbors down that path. Arrow moves back to ${node}.`
          });
          updateNodeClass(neighbor, 'bg-dsa-green text-white sketch-border-green opacity-70');
          highlightEdge(node, neighbor, true);
          await sleep(800);
          highlightEdge(node, neighbor, false);
        }
      }
      
      if (!hasUnvisited) {
        setExplanation({
          step: `Dead End at ${node}`,
          reason: `${node} has no unvisited neighbors. Preparing to backtrack.`
        });
        await sleep(800);
      }
    };

    await dfsRecursive('A', 0);
    
    // Clean up stack explicitly to []
    setQueueOrStack([]);

    setExplanation({
      step: `DFS Complete`,
      reason: "All paths explored deeply and backtracked completely!"
    });
  };

  const handleStart = async () => {
    if (isAnimating) return;
    
    if (algo === "compare") {
      setShowComparison(true);
      return;
    }

    setIsAnimating(true);
    resetState();
    
    if (algo === "bfs") {
      await runBFS();
    } else if (algo === "dfs") {
      await runDFS();
    }
    
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      
      {/* Top Header / Nav */}
      <div className="flex items-center justify-between p-6 border-b-4 border-foreground/20 bg-white">
        <h2 className="text-3xl font-hand text-dsa-blue sketch-border-blue inline-block px-4 py-1 transform -rotate-1">
          Graph Traversal
        </h2>
        
        <div className="flex gap-4 items-center">
          <select 
            value={algo}
            onChange={handleAlgoChange}
            disabled={isAnimating}
            className="px-3 py-2 sketch-border outline-none focus:bg-blue-50 transition-colors font-hand text-xl disabled:opacity-50 cursor-pointer bg-white"
          >
            <option value="bfs">Breadth First Search (BFS)</option>
            <option value="dfs">Depth First Search (DFS)</option>
            <option value="compare">Side-by-Side Comparison</option>
          </select>
          
          <button onClick={handleStart} disabled={isAnimating} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-4 py-2 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
            <Play size={18} /> {algo === "compare" ? "Show Comparison" : "Start Animation"}
          </button>

          <button onClick={resetState} disabled={isAnimating} className="bg-foreground/5 text-foreground/80 border-2 border-foreground/20 px-4 py-2 sketch-border hover:bg-foreground/10 transition-colors flex items-center gap-2 font-bold disabled:opacity-50">
            <RotateCcw size={18} /> Reset
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: React Flow Canvas */}
        <div className="flex-1 relative border-r-4 border-foreground/20 bg-background/50 dot-pattern">
          
          {showComparison ? (
            <div className="absolute inset-0 p-8 overflow-y-auto bg-white z-20 flex flex-col items-center">
              <h3 className="text-4xl font-hand text-foreground font-bold mb-12 bg-foreground/5 sketch-border p-4">BFS vs DFS Traversal Order</h3>
              
              <div className="flex gap-12 w-full max-w-4xl">
                <div className="flex-1 flex flex-col gap-4">
                  <h4 className="text-2xl font-hand font-bold text-dsa-blue text-center">Breadth First Search</h4>
                  <div className="sketch-border-blue p-6 bg-dsa-blue/5 text-xl font-mono text-center font-bold tracking-widest text-dsa-blue">
                    A → B → C → D → E → F → G
                  </div>
                  <p className="font-hand text-lg text-foreground/70 mt-2 text-center">
                    Explores level by level (Queue). Like a wave expanding outward.
                  </p>
                </div>

                <div className="flex-1 flex flex-col gap-4">
                  <h4 className="text-2xl font-hand font-bold text-dsa-purple text-center">Depth First Search</h4>
                  <div className="sketch-border-purple p-6 bg-dsa-purple/5 text-xl font-mono text-center font-bold tracking-widest text-dsa-purple">
                    A → B → D → E → C → F → G
                  </div>
                  <p className="font-hand text-lg text-foreground/70 mt-2 text-center">
                    Explores one path deeply before backtracking (Stack). Like navigating a maze.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              proOptions={{ hideAttribution: true }}
              nodesDraggable={true}
              nodesConnectable={false}
            >
              <Background color="#3b82f6" gap={20} size={1} variant={BackgroundVariant.Dots} />
              <Controls />
            </ReactFlow>
          )}
        </div>
        
        {/* Right Panel: Explanation */}
        {!showComparison && (
          <div className="w-[350px] bg-white p-6 overflow-y-auto flex flex-col gap-6 shadow-[-4px_0_15px_rgba(0,0,0,0.05)] z-20">
             
             <div className="flex flex-col gap-2">
               <div className="text-sm font-bold text-foreground/40 uppercase tracking-wider">
                 {algo === "bfs" ? "Queue (Front -> Back)" : "Stack (Top -> Bottom)"}
               </div>
               <div className="font-hand text-2xl sketch-border p-3 text-center bg-foreground/5 min-h-[60px] flex items-center justify-center font-bold text-foreground/80">
                 {queueOrStack.length > 0 ? `[ ${queueOrStack.join(", ")} ]` : "Empty"}
               </div>
             </div>

             <div className="flex flex-col gap-2">
               <div className="text-sm font-bold text-foreground/40 uppercase tracking-wider">Traversal Order</div>
               <div className="font-hand text-xl p-3 border-b-2 border-dashed border-foreground/20 text-center font-bold text-dsa-green">
                 {traversalOrder.length > 0 ? traversalOrder.join(" → ") : "..."}
               </div>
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
        )}
      </div>
      
      {/* Bottom Panel: Stats */}
      {!showComparison && (
        <div className="h-16 bg-white border-t-4 border-foreground/20 flex items-center justify-center sm:justify-start px-8 gap-6 sm:gap-12 font-hand text-lg sm:text-xl font-bold shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-20">
           <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
             <span className="text-foreground/50 text-xs sm:text-base uppercase">Nodes Visited:</span>
             <span className="text-dsa-purple">{nodesExplored} / {initialNodes.length}</span>
           </div>
           <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
             <span className="text-foreground/50 text-xs sm:text-base uppercase">Max Depth:</span>
             <span className="text-dsa-blue">{depth}</span>
           </div>
           <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
             <span className="text-foreground/50 text-xs sm:text-base uppercase">Edges Traversed:</span>
             <span className="text-dsa-red">{edgesTraversed}</span>
           </div>
        </div>
      )}

    </div>
  );
}

export default function PathfindingVisualizerWrapper() {
  return (
    <ReactFlowProvider>
      <VisualizerInner />
    </ReactFlowProvider>
  )
}
