"use client";

import { useEffect } from "react";
import { useDSAStore } from "@/store/useDSAStore";
import HashMapVisualizer from "@/components/visualizers/HashMapVisualizer";

export default function HashMapPage() {
  const setInfoPanel = useDSAStore(state => state.setInfoPanel);

  useEffect(() => {
    setInfoPanel({
      title: "Hash Map",
      description: "A Hash Map maps keys to values using a hash function. It computes an index into an array of buckets, where the desired value can be found.",
      timeComplexity: "O(1) average access",
      spaceComplexity: "O(n)"
    });
  }, [setInfoPanel]);

  return <HashMapVisualizer />;
}
