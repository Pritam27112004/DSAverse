"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { ReactFlow, Background, Controls, Node, Edge, BackgroundVariant, applyNodeChanges, NodeChange, applyEdgeChanges, EdgeChange, addEdge, Connection, MarkerType, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useDSAStore } from "@/store/useDSAStore";
import { Plus, Trash2, RotateCcw, BoxSelect, Waypoints } from "lucide-react";

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const COMPONENT_COLORS = [
  "bg-dsa-blue/20 sketch-border-blue text-dsa-blue",
  "bg-dsa-green/20 sketch-border-green text-dsa-green",
  "bg-dsa-orange/20 sketch-border-orange text-dsa-orange",
  "bg-dsa-purple/20 sketch-border-purple text-dsa-purple",
  "bg-dsa-yellow/20 sketch-border-yellow text-dsa-orange",
  "bg-dsa-red/20 sketch-border-red text-dsa-red",
];

function VisualizerInner() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const [isDirected, setIsDirected] = useState(false);
  const [isWeighted, setIsWeighted] = useState(false);
  
  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => {
      let weight = "";
      if (isWeighted) {
        const input = window.prompt("Enter edge weight (e.g., 5):", "1");
        if (input === null) return; // cancelled
        weight = input.trim();
      }

      setEdges((eds) => addEdge({
        ...params,
        label: isWeighted ? weight : "",
        labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 },
        labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 },
        type: 'default',
        markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined,
        style: { strokeWidth: 3, stroke: "#171717" }
      }, eds));
    },
    [isWeighted, isDirected]
  );

  // Update edges when mode changes
  useEffect(() => {
    setEdges(eds => eds.map(e => ({
      ...e,
      markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined,
      label: isWeighted ? (e.label || "1") : "",
    })));
  }, [isDirected, isWeighted]);

  const addVertex = () => {
    // find next available letter
    let nextLabel = "A";
    for (let i = 0; i < ALPHABET.length; i++) {
      if (!nodes.find(n => n.data.label === ALPHABET[i])) {
        nextLabel = ALPHABET[i];
        break;
      }
    }
    
    // if Z is passed, use AA, etc... fallback to number
    if (!nextLabel && nodes.length >= 26) {
      nextLabel = `V${nodes.length + 1}`;
    }

    const newNode: Node = {
      id: nextLabel,
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: { label: nextLabel },
      className: "w-16 h-16 rounded-full flex items-center justify-center font-hand font-bold text-2xl shadow-sm transition-all duration-300 sketch-border"
    };

    setNodes(nds => [...nds, newNode]);
  };

  const clearGraph = () => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
  };

  const generateSample = () => {
    const sampleNodes: Node[] = [
      { id: 'A', position: { x: 150, y: 100 }, data: { label: 'A' }, className: '' },
      { id: 'B', position: { x: 300, y: 50 }, data: { label: 'B' }, className: '' },
      { id: 'C', position: { x: 300, y: 150 }, data: { label: 'C' }, className: '' },
      { id: 'D', position: { x: 450, y: 100 }, data: { label: 'D' }, className: '' },
      { id: 'E', position: { x: 150, y: 250 }, data: { label: 'E' }, className: '' },
      { id: 'F', position: { x: 300, y: 250 }, data: { label: 'F' }, className: '' },
    ].map(n => ({ ...n, className: "w-16 h-16 rounded-full flex items-center justify-center font-hand font-bold text-2xl shadow-sm transition-all duration-300 sketch-border" }));

    const sampleEdges: Edge[] = [
      { id: 'e-A-B', source: 'A', target: 'B', label: isWeighted ? "5" : "", labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 }, labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 }, markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined, style: { strokeWidth: 3, stroke: "#171717" } },
      { id: 'e-A-C', source: 'A', target: 'C', label: isWeighted ? "2" : "", labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 }, labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 }, markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined, style: { strokeWidth: 3, stroke: "#171717" } },
      { id: 'e-B-D', source: 'B', target: 'D', label: isWeighted ? "1" : "", labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 }, labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 }, markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined, style: { strokeWidth: 3, stroke: "#171717" } },
      { id: 'e-C-D', source: 'C', target: 'D', label: isWeighted ? "8" : "", labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 }, labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 }, markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined, style: { strokeWidth: 3, stroke: "#171717" } },
      { id: 'e-E-F', source: 'E', target: 'F', label: isWeighted ? "3" : "", labelStyle: { fontFamily: "var(--font-hand)", fontWeight: "bold", fill: "#171717", fontSize: 16 }, labelBgStyle: { fill: "#ffffff", fillOpacity: 0.8 }, markerEnd: isDirected ? { type: MarkerType.ArrowClosed, color: "#171717" } : undefined, style: { strokeWidth: 3, stroke: "#171717" } },
    ];

    setNodes(sampleNodes);
    setEdges(sampleEdges);
    setSelectedNode(null);
  };

  const onNodeClick = (event: React.MouseEvent, node: Node) => {
    if (deleteMode) {
      setNodes(nds => nds.filter(n => n.id !== node.id));
      setEdges(eds => eds.filter(e => e.source !== node.id && e.target !== node.id));
      if (selectedNode?.id === node.id) setSelectedNode(null);
    } else {
      setSelectedNode(node.id === selectedNode?.id ? null : node); // Toggle selection
    }
  };

  const onEdgeClick = (event: React.MouseEvent, edge: Edge) => {
    if (deleteMode) {
      setEdges(eds => eds.filter(e => e.id !== edge.id));
    }
  };

  const onPaneClick = () => {
    setSelectedNode(null);
  };

  // --- DERIVED GRAPH DATA ---
  
  // 1. Adjacency List
  const adjList = useMemo(() => {
    const list: Record<string, {node: string, weight?: string}[]> = {};
    nodes.forEach(n => list[n.id] = []);
    edges.forEach(e => {
      if (!list[e.source]) list[e.source] = [];
      list[e.source].push({ node: e.target, weight: e.label as string });
      
      if (!isDirected) {
        if (!list[e.target]) list[e.target] = [];
        list[e.target].push({ node: e.source, weight: e.label as string });
      }
    });
    return list;
  }, [nodes, edges, isDirected]);

  // 2. Connected Components
  const connectedComponents = useMemo(() => {
    const visited = new Set<string>();
    const components: string[][] = [];
    
    // For components, we treat the graph as undirected regardless of mode to group physical clusters
    const undirectedList: Record<string, string[]> = {};
    nodes.forEach(n => undirectedList[n.id] = []);
    edges.forEach(e => {
      undirectedList[e.source]?.push(e.target);
      undirectedList[e.target]?.push(e.source);
    });

    for (const node of nodes) {
      if (!visited.has(node.id)) {
        const component: string[] = [];
        const queue = [node.id];
        visited.add(node.id);
        
        while(queue.length > 0) {
          const curr = queue.shift()!;
          component.push(curr);
          
          for (const neighbor of (undirectedList[curr] || [])) {
            if (!visited.has(neighbor)) {
              visited.add(neighbor);
              queue.push(neighbor);
            }
          }
        }
        components.push(component);
      }
    }
    return components;
  }, [nodes, edges]);

  // 3. Adjacency Matrix
 // 3. Adjacency Matrix
const sortedNodeIds = useMemo(() => nodes.map(n => n.id).sort(), [nodes]);

const adjMatrix = useMemo(() => {
  const matrix: (number | string)[][] = Array(nodes.length)
    .fill(0)
    .map(() => Array(nodes.length).fill(0));

  const idToIndex = sortedNodeIds.reduce(
    (acc, id, idx) => ({ ...acc, [id]: idx }),
    {} as Record<string, number>
  );

  edges.forEach((e) => {
    const srcIdx = idToIndex[e.source];
    const tgtIdx = idToIndex[e.target];

    if (srcIdx !== undefined && tgtIdx !== undefined) {
      const val: string | number = isWeighted
        ? String(e.label ?? "1")
        : 1;

      matrix[srcIdx][tgtIdx] = val;

      if (!isDirected) {
        matrix[tgtIdx][srcIdx] = val;
      }
    }
  });

  return matrix;
}, [edges, sortedNodeIds, isDirected, isWeighted]);

  // --- DYNAMIC STYLING BASED ON STATE ---
  
  const styledNodes = useMemo(() => {
    return nodes.map(node => {
      let baseClass = "w-16 h-16 rounded-full flex items-center justify-center font-hand font-bold text-2xl shadow-sm transition-all duration-300 sketch-border ";
      
      // Determine component color
      const compIdx = connectedComponents.findIndex(comp => comp.includes(node.id));
      const compColor = compIdx >= 0 ? COMPONENT_COLORS[compIdx % COMPONENT_COLORS.length] : "bg-white";
      
      // Highlight logic
      if (selectedNode) {
        const isSelected = selectedNode.id === node.id;
        const isNeighbor = adjList[selectedNode.id]?.some(n => n.node === node.id);
        
        if (isSelected) {
          baseClass += "bg-dsa-blue text-white ring-4 ring-dsa-blue/30 scale-110 ";
        } else if (isNeighbor) {
          baseClass += "bg-dsa-green text-white ring-4 ring-dsa-green/30 scale-105 ";
        } else {
          baseClass += `${compColor} opacity-40 `; // Fade non-neighbors
        }
      } else {
        baseClass += compColor;
      }

      return { ...node, className: baseClass };
    });
  }, [nodes, connectedComponents, selectedNode, adjList]);

  const styledEdges = useMemo(() => {
    return edges.map(edge => {
      let isConnectedToSelected = false;
      if (selectedNode) {
        // If directed, highlight outgoing edges. If undirected, highlight all incident edges.
        if (isDirected) {
          isConnectedToSelected = edge.source === selectedNode.id;
        } else {
          isConnectedToSelected = edge.source === selectedNode.id || edge.target === selectedNode.id;
        }
      }
      
      return {
        ...edge,
        animated: isConnectedToSelected,
        style: { 
          strokeWidth: isConnectedToSelected ? 4 : 3, 
          stroke: isConnectedToSelected ? "var(--dsa-blue)" : "#171717",
          opacity: selectedNode && !isConnectedToSelected ? 0.2 : 1
        },
        markerEnd: isDirected ? { 
          type: MarkerType.ArrowClosed, 
          color: isConnectedToSelected ? "var(--dsa-blue)" : "#171717" 
        } : undefined,
      };
    });
  }, [edges, selectedNode, isDirected]);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      
      {/* Top Header / Toolbar */}
      <div className="flex items-center justify-between p-6 border-b-4 border-foreground/20 bg-white">
        <h2 className="text-3xl font-hand text-dsa-purple sketch-border-purple inline-block px-4 py-1 transform -rotate-1">
          Graph Playground
        </h2>
        
        <div className="flex gap-6 items-center">
          
          <div className="flex gap-2">
            <button 
              onClick={() => setIsDirected(!isDirected)}
              className={`px-3 py-1 font-hand font-bold sketch-border transition-colors ${isDirected ? 'bg-dsa-purple text-white' : 'bg-foreground/5'}`}
            >
              {isDirected ? "Directed" : "Undirected"}
            </button>
            <button 
              onClick={() => setIsWeighted(!isWeighted)}
              className={`px-3 py-1 font-hand font-bold sketch-border transition-colors ${isWeighted ? 'bg-dsa-orange text-white' : 'bg-foreground/5'}`}
            >
              {isWeighted ? "Weighted" : "Unweighted"}
            </button>
          </div>

          <div className="h-8 w-1 bg-foreground/10 mx-2"></div>

          <div className="flex gap-2">
            <button onClick={addVertex} className="bg-dsa-blue/10 text-dsa-blue border-2 border-dsa-blue px-3 py-1 sketch-border hover:bg-dsa-blue hover:text-white transition-colors flex items-center gap-1 font-bold">
              <Plus size={16} /> Vertex
            </button>
            
            <button 
              onClick={() => setDeleteMode(!deleteMode)} 
              className={`border-2 px-3 py-1 sketch-border transition-colors flex items-center gap-1 font-bold ${deleteMode ? 'bg-dsa-red text-white border-dsa-red' : 'bg-dsa-red/10 text-dsa-red border-dsa-red hover:bg-dsa-red hover:text-white'}`}
            >
              <Trash2 size={16} /> {deleteMode ? "Click to Delete" : "Delete"}
            </button>
          </div>

          <div className="h-8 w-1 bg-foreground/10 mx-2"></div>

          <div className="flex gap-2">
            <button onClick={generateSample} className="bg-foreground/5 text-foreground/80 border-2 border-foreground/20 px-3 py-1 sketch-border hover:bg-foreground/10 transition-colors flex items-center gap-1 font-bold text-sm">
              <Waypoints size={16} /> Sample
            </button>
            <button onClick={clearGraph} className="bg-foreground/5 text-foreground/80 border-2 border-foreground/20 px-3 py-1 sketch-border hover:bg-foreground/10 transition-colors flex items-center gap-1 font-bold text-sm">
              <RotateCcw size={16} /> Clear
            </button>
          </div>

        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: React Flow Canvas */}
        <div className="flex-1 relative border-r-4 border-foreground/20 bg-background/50 dot-pattern">
          
          <div className="absolute top-4 left-4 z-10 font-hand text-foreground/50 bg-white/80 p-2 sketch-border backdrop-blur-sm pointer-events-none">
            {deleteMode ? "Delete Mode: Click a vertex or edge to remove it." : "Draw edges by dragging between nodes."}
          </div>

          <ReactFlow
            nodes={styledNodes}
            edges={styledEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onEdgeClick={onEdgeClick}
            onPaneClick={onPaneClick}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            proOptions={{ hideAttribution: true }}
            nodesDraggable={true}
            connectOnClick={false}
          >
            <Background color="#a855f7" gap={20} size={1} variant={BackgroundVariant.Dots} />
            <Controls />
          </ReactFlow>
        </div>
        
        {/* Right Panel: Data Structures */}
        <div className="w-[400px] bg-white p-6 overflow-y-auto flex flex-col gap-6 shadow-[-4px_0_15px_rgba(0,0,0,0.05)] z-20">
             
             {/* Adjacency List */}
             <div className="flex flex-col gap-2">
               <div className="text-sm font-bold text-foreground/40 uppercase tracking-wider">Adjacency List</div>
               <div className="bg-foreground/5 sketch-border p-4 min-h-[150px]">
                 {sortedNodeIds.length === 0 ? (
                   <span className="text-foreground/40 font-hand text-lg italic">Empty graph...</span>
                 ) : (
                   sortedNodeIds.map(nodeId => (
                     <div key={nodeId} className="flex gap-4 font-mono text-lg mb-2 items-center">
                       <span className="font-bold text-dsa-purple">{nodeId}</span>
                       <span className="text-foreground/40">→</span>
                       <span className="font-bold text-foreground/80">
                         {adjList[nodeId].length === 0 ? "Ø" : adjList[nodeId].map(n => isWeighted ? `${n.node}(${n.weight})` : n.node).join(", ")}
                       </span>
                     </div>
                   ))
                 )}
               </div>
             </div>

             {/* Adjacency Matrix */}
             <div className="flex flex-col gap-2">
               <div className="text-sm font-bold text-foreground/40 uppercase tracking-wider">Adjacency Matrix</div>
               <div className="bg-foreground/5 sketch-border p-4 overflow-x-auto min-h-[150px]">
                 {sortedNodeIds.length === 0 ? (
                   <span className="text-foreground/40 font-hand text-lg italic">Empty graph...</span>
                 ) : (
                   <table className="w-full text-center font-mono text-sm border-collapse">
                     <thead>
                       <tr>
                         <th className="p-1 text-foreground/40"></th>
                         {sortedNodeIds.map(id => <th key={`th-${id}`} className="p-1 font-bold text-dsa-purple">{id}</th>)}
                       </tr>
                     </thead>
                     <tbody>
                       {sortedNodeIds.map((rowId, r) => (
                         <tr key={`tr-${rowId}`}>
                           <td className="p-1 font-bold text-dsa-purple">{rowId}</td>
                           {sortedNodeIds.map((colId, c) => {
                             const val = adjMatrix[r][c];
                             const hasEdge = val !== 0;
                             let bgClass = "";
                             // Highlight cells related to selected node
                             if (selectedNode) {
                               if (isDirected) {
                                 if (rowId === selectedNode.id && hasEdge) bgClass = "bg-dsa-blue/20 text-dsa-blue font-bold";
                               } else {
                                 if ((rowId === selectedNode.id || colId === selectedNode.id) && hasEdge) bgClass = "bg-dsa-blue/20 text-dsa-blue font-bold";
                               }
                             } else if (hasEdge) {
                               bgClass = "font-bold text-foreground";
                             } else {
                               bgClass = "text-foreground/30";
                             }
                             
                             return (
                               <td key={`td-${rowId}-${colId}`} className={`p-1 border border-foreground/10 ${bgClass}`}>
                                 {val}
                               </td>
                             );
                           })}
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 )}
               </div>
             </div>

             {/* Educational Notes */}
             <div className="flex-1 mt-4">
                <div className="text-sm font-bold text-dsa-orange uppercase tracking-wider mb-2">Did You Know?</div>
                <div className="font-hand text-lg text-foreground/80 leading-relaxed bg-dsa-orange/5 p-4 sketch-border-orange">
                  A graph is a collection of <b>vertices</b> (nodes) and <b>edges</b> (connections). 
                  <br/><br/>
                  <b>Adjacency Lists</b> are memory-efficient for sparse graphs (like social networks).
                  <br/><br/>
                  <b>Adjacency Matrices</b> are fast for checking if an edge exists, but use $O(V^2)$ memory!
                </div>
             </div>

        </div>
      </div>
      
      {/* Bottom Panel: Stats & Selection Details */}
      <div className="min-h-[64px] bg-white border-t-4 border-foreground/20 flex flex-wrap items-center px-8 py-3 gap-8 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-20">
         
         <div className="flex items-center gap-6 border-r-2 border-foreground/10 pr-6">
           <div className="flex items-center gap-2">
             <span className="text-foreground/50 text-sm font-bold uppercase">Vertices:</span>
             <span className="font-hand text-xl font-bold text-dsa-purple">{nodes.length}</span>
           </div>
           <div className="flex items-center gap-2">
             <span className="text-foreground/50 text-sm font-bold uppercase">Edges:</span>
             <span className="font-hand text-xl font-bold text-dsa-orange">{edges.length}</span>
           </div>
           <div className="flex items-center gap-2">
             <span className="text-foreground/50 text-sm font-bold uppercase">Components:</span>
             <span className="font-hand text-xl font-bold text-foreground">{connectedComponents.length}</span>
           </div>
         </div>

         <div className="flex-1 flex items-center">
           {selectedNode ? (
             <div className="flex items-center gap-6 bg-dsa-blue/10 px-4 py-1 sketch-border-blue animate-in fade-in">
               <div className="flex items-center gap-2">
                 <span className="text-foreground/50 text-sm font-bold uppercase">Selected:</span>
                 <span className="font-hand text-2xl font-bold text-dsa-blue">{selectedNode.id}</span>
               </div>
               
               {isDirected ? (
                 <>
                   <div className="flex items-center gap-2">
                     <span className="text-foreground/50 text-sm font-bold uppercase">Out-Degree:</span>
                     <span className="font-hand text-xl font-bold text-foreground">{adjList[selectedNode.id]?.length || 0}</span>
                   </div>
                 </>
               ) : (
                 <div className="flex items-center gap-2">
                   <span className="text-foreground/50 text-sm font-bold uppercase">Degree:</span>
                   <span className="font-hand text-xl font-bold text-foreground">{adjList[selectedNode.id]?.length || 0}</span>
                 </div>
               )}

               <div className="flex items-center gap-2">
                 <span className="text-foreground/50 text-sm font-bold uppercase">Neighbors:</span>
                 <span className="font-hand text-xl font-bold text-dsa-green">
                   {adjList[selectedNode.id]?.length > 0 ? adjList[selectedNode.id].map(n => n.node).join(", ") : "None"}
                 </span>
               </div>
             </div>
           ) : (
             <span className="text-foreground/40 font-hand text-lg italic">Click a node to inspect its properties...</span>
           )}
         </div>

      </div>

    </div>
  );
}

export default function GraphVisualizerWrapper() {
  return (
    <ReactFlowProvider>
      <VisualizerInner />
    </ReactFlowProvider>
  )
}
