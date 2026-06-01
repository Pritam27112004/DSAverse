"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import QueueVisualizer from "@/components/visualizers/QueueVisualizer";

export default function QueuePage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Queue",
      description: "A Queue is a linear data structure that follows the FIFO (First-In-First-Out) principle. Elements are added at the 'rear' and removed from the 'front'.",
      timeComplexity: "O(1) enqueue/dequeue",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <QueueVisualizer />;
}
