"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import StackVisualizer from "@/components/visualizers/StackVisualizer";

export default function StackPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Stack",
      description: "A Stack is a linear data structure that follows the LIFO (Last-In-First-Out) principle. Elements are added and removed from the same end, called the 'top'.",
      timeComplexity: "O(1) push/pop",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <StackVisualizer />;
}
