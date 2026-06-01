"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import RecursionVisualizer from "@/components/visualizers/RecursionVisualizer";

export default function RecursionPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Recursion",
      description: "Recursion occurs when a function calls itself. A recursive function must have a base case to terminate, otherwise it will run infinitely (or until a stack overflow).",
      timeComplexity: "Varies",
      spaceComplexity: "O(depth of recursive tree)"
    });
  }, [setInfoPanel]);

  return <RecursionVisualizer />;
}
