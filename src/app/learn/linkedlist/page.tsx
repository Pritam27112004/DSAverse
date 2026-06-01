"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import LinkedListVisualizer from "@/components/visualizers/LinkedListVisualizer";

export default function LinkedListPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Linked List",
      description: "A Linked List is a linear data structure where elements are not stored at contiguous memory locations. Instead, elements are linked using pointers.",
      timeComplexity: "O(n) search",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <LinkedListVisualizer />;
}
