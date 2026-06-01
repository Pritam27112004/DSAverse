"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import BacktrackingVisualizer from "@/components/visualizers/BacktrackingVisualizer";

export default function BacktrackingPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Backtracking",
      description: "Backtracking is an algorithmic technique for solving problems recursively by trying to build a solution incrementally, one piece at a time, removing those solutions that fail to satisfy the constraints of the problem at any point of time.",
      timeComplexity: "Exponential",
      spaceComplexity: "O(depth of recursion)"
    });
  }, [setInfoPanel]);

  return <BacktrackingVisualizer />;
}
