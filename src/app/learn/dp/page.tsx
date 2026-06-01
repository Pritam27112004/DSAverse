"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import DPVisualizer from "@/components/visualizers/DPVisualizer";

export default function DPPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Dynamic Programming",
      description: "Dynamic Programming is an algorithmic technique for solving an optimization problem by breaking it down into simpler subproblems and utilizing the fact that the optimal solution to the overall problem depends upon the optimal solution to its subproblems.",
      timeComplexity: "O(n * W)",
      spaceComplexity: "O(n * W)"
    });
  }, [setInfoPanel]);

  return <DPVisualizer />;
}
