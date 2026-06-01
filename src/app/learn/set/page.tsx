"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import SetVisualizer from "@/components/visualizers/SetVisualizer";

export default function SetPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Set",
      description: "A Set is an abstract data type that can store unique values, without any particular order. Attempting to add an element that already exists in the set has no effect.",
      timeComplexity: "O(1) average add/remove",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <SetVisualizer />;
}
