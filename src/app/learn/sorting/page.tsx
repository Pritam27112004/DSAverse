"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import SortingVisualizer from "@/components/visualizers/SortingVisualizer";

export default function SortingPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Sorting Algorithms",
      description: "Sorting algorithms rearrange a given array or list elements according to a comparison operator on the elements. The comparison operator is used to decide the new order of elements.",
      timeComplexity: "Varies",
      spaceComplexity: "Varies"
    });
  }, [setInfoPanel]);

  return <SortingVisualizer />;
}
