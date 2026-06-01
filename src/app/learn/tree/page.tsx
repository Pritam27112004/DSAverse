"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import TreeVisualizer from "@/components/visualizers/TreeVisualizer";

export default function TreePage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Binary Search Tree",
      description: "A BST is a node-based binary tree data structure where the left subtree contains only nodes with keys lesser than the node's key, and the right subtree contains only nodes with keys greater than the node's key.",
      timeComplexity: "O(log n) avg search",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <TreeVisualizer />;
}
