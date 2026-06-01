"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import DivideConquerVisualizer from "@/components/visualizers/DivideConquerVisualizer";

export default function DivideConquerPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Divide & Conquer",
      description: "An algorithm design paradigm that works by recursively breaking down a problem into two or more sub-problems of the same or related type, until these become simple enough to be solved directly. The solutions to the sub-problems are then combined to give a solution to the original problem.",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n) or O(log n)"
    });
  }, [setInfoPanel]);

  return <DivideConquerVisualizer />;
}
