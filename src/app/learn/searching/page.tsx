"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import BinarySearchVisualizer from "@/components/visualizers/BinarySearchVisualizer";

export default function SearchingPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Binary Search",
      description: "Binary search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item.",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)"
    });
  }, [setInfoPanel]);

  return <BinarySearchVisualizer />;
}
