"use client";

import { useState, useCallback } from "react";
import { ReactFlow, Background, Controls, Node, Edge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange, BackgroundVariant } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useDSAStore } from "@/store/useDSAStore";

const initialNodes: Node[] = [
  { id: "1", position: { x: 400, y: 50 }, data: { label: "50" }, className: "sketch-border-green bg-white text-dsa-green font-hand font-bold text-2xl w-16 h-16 flex items-center justify-center rounded-full shadow-[4px_4px_0_0_rgba(34,197,94,0.2)] border-2 border-foreground" },
  { id: "2", position: { x: 300, y: 150 }, data: { label: "30" }, className: "sketch-border-green bg-white text-dsa-green font-hand font-bold text-2xl w-16 h-16 flex items-center justify-center rounded-full shadow-[4px_4px_0_0_rgba(34,197,94,0.2)] border-2 border-foreground" },
  { id: "3", position: { x: 500, y: 150 }, data: { label: "70" }, className: "sketch-border-green bg-white text-dsa-green font-hand font-bold text-2xl w-16 h-16 flex items-center justify-center rounded-full shadow-[4px_4px_0_0_rgba(34,197,94,0.2)] border-2 border-foreground" },
  { id: "4", position: { x: 250, y: 250 }, data: { label: "20" }, className: "sketch-border-green bg-white text-dsa-green font-hand font-bold text-2xl w-16 h-16 flex items-center justify-center rounded-full shadow-[4px_4px_0_0_rgba(34,197,94,0.2)] border-2 border-foreground" },
  { id: "5", position: { x: 350, y: 250 }, data: { label: "40" }, className: "sketch-border-green bg-white text-dsa-green font-hand font-bold text-2xl w-16 h-16 flex items-center justify-center rounded-full shadow-[4px_4px_0_0_rgba(34,197,94,0.2)] border-2 border-foreground" },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", style: { strokeWidth: 3, stroke: "#171717" } },
  { id: "e1-3", source: "1", target: "3", style: { strokeWidth: 3, stroke: "#171717" } },
  { id: "e2-4", source: "2", target: "4", style: { strokeWidth: 3, stroke: "#171717" } },
  { id: "e2-5", source: "2", target: "5", style: { strokeWidth: 3, stroke: "#171717" } },
];

export default function TreeVisualizer() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="p-8 pb-0 w-full text-left max-w-4xl absolute z-10 pointer-events-none">
        <h2 className="text-4xl font-hand text-dsa-green sketch-border-green inline-block px-6 py-2 bg-white transform rotate-1 pointer-events-auto">
          Binary Search Tree
        </h2>
        <p className="mt-4 font-hand text-xl bg-white/80 sketch-border p-2 pointer-events-auto inline-block text-foreground/70">
          Try dragging the nodes around!
        </p>
      </div>

      <div className="flex-1 w-full h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#000000" gap={20} size={1} variant={BackgroundVariant.Dots} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
