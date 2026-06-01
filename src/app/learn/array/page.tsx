"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import ArrayVisualizer from "@/components/visualizers/ArrayVisualizer";

export default function ArrayPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Array",
      description: "An array is a collection of items stored at contiguous memory locations. The idea is to store multiple items of the same type together so they can be accessed quickly via an index.",
      timeComplexity: "O(1) access",
      spaceComplexity: "O(n) total"
    });
  }, [setInfoPanel]);

  return <ArrayVisualizer />;
}
