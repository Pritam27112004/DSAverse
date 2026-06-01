"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import PathfindingVisualizer from "@/components/visualizers/PathfindingVisualizer";

export default function PathfindingPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Breadth-First Search",
      description: "BFS explores all neighbors at the present depth prior to moving on to the nodes at the next depth level. In an unweighted grid, BFS guarantees the shortest path.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    });
  }, [setInfoPanel]);

  return <PathfindingVisualizer />;
}
