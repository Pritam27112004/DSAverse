"use client";

import { useDSAStore } from "@/store/useDSAStore";
import { BookOpen, Clock, HardDrive, Info } from "lucide-react";

export default function RightPanel() {
  const infoPanel = useDSAStore((state) => state.infoPanel);

  return (
    <aside className="w-80 h-full bg-white border-l-2 border-foreground/10 flex flex-col z-10 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.05)] overflow-y-auto">
      <div className="p-6 border-b-2 border-foreground/10 flex items-center gap-2">
        <BookOpen className="text-dsa-purple" />
        <h2 className="text-xl font-bold font-sans">Notebook</h2>
      </div>
      
      <div className="p-6 flex flex-col gap-6">
        <div className="sketch-border-purple p-4 bg-purple-50/50">
          <h3 className="font-hand text-2xl text-dsa-purple mb-2 flex items-center gap-2">
            <Info size={20} />
            {infoPanel.title}
          </h3>
          <p className="text-foreground/80 leading-relaxed text-sm">
            {infoPanel.description}
          </p>
        </div>

        {(infoPanel.timeComplexity || infoPanel.spaceComplexity) && (
          <div className="sketch-border p-4 bg-white shadow-[4px_4px_0_0_#171717]">
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-foreground/50">Complexity</h3>
            <div className="flex flex-col gap-3">
              {infoPanel.timeComplexity && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={16} className="text-dsa-orange" />
                    <span>Time</span>
                  </div>
                  <code className="font-mono bg-foreground/5 px-2 py-1 rounded text-sm text-dsa-orange font-bold">
                    {infoPanel.timeComplexity}
                  </code>
                </div>
              )}
              {infoPanel.spaceComplexity && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <HardDrive size={16} className="text-dsa-blue" />
                    <span>Space</span>
                  </div>
                  <code className="font-mono bg-foreground/5 px-2 py-1 rounded text-sm text-dsa-blue font-bold">
                    {infoPanel.spaceComplexity}
                  </code>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
