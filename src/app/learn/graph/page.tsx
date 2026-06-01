"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import GraphVisualizer from "@/components/visualizers/GraphVisualizer";

export default function GraphPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Graph",
      description: "A Graph is a non-linear data structure consisting of nodes (vertices) and edges. Edges can be directed or undirected, and can connect any two nodes.",
      timeComplexity: "Depends on algorithm",
      spaceComplexity: "O(V + E)"
    });
  }, [setInfoPanel]);

  return <GraphVisualizer />;
}
