"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useDSAStore } from "@/store/useDSAStore";
import { Layers, List, Box, Workflow, Network, Home, CircleDashed, GitMerge, Share2, BarChart2, Search as SearchIcon, Map as MapIcon, Repeat, Undo2, Grid, Split } from "lucide-react";
import { useEffect } from "react";

const modules = [
  { id: "array", name: "Array", icon: <Box size={18} />, path: "/learn/array", color: "text-dsa-blue" },
  { id: "stack", name: "Stack", icon: <Layers size={18} />, path: "/learn/stack", color: "text-dsa-red" },
  { id: "queue", name: "Queue", icon: <List size={18} />, path: "/learn/queue", color: "text-dsa-green" },
  { id: "linkedlist", name: "Linked List", icon: <Workflow size={18} />, path: "/learn/linkedlist", color: "text-dsa-purple" },
  { id: "hashmap", name: "Hash Map", icon: <Network size={18} />, path: "/learn/hashmap", color: "text-dsa-orange" },
  { id: "set", name: "Set", icon: <CircleDashed size={18} />, path: "/learn/set", color: "text-dsa-blue" },
  { id: "tree", name: "Tree (BST)", icon: <GitMerge size={18} />, path: "/learn/tree", color: "text-dsa-green" },
  { id: "graph", name: "Graph", icon: <Share2 size={18} />, path: "/learn/graph", color: "text-dsa-purple" },
  { id: "sorting", name: "Sorting", icon: <BarChart2 size={18} />, path: "/learn/sorting", color: "text-dsa-orange" },
  { id: "searching", name: "Searching", icon: <SearchIcon size={18} />, path: "/learn/searching", color: "text-dsa-blue" },
  { id: "divide-conquer", name: "Divide & Conquer", icon: <Split size={18} />, path: "/learn/divide-conquer", color: "text-dsa-red" },
  { id: "pathfinding", name: "Pathfinding", icon: <MapIcon size={18} />, path: "/learn/pathfinding", color: "text-dsa-green" },
  { id: "recursion", name: "Recursion", icon: <Repeat size={18} />, path: "/learn/recursion", color: "text-dsa-purple" },
  { id: "backtracking", name: "Backtracking", icon: <Undo2 size={18} />, path: "/learn/backtracking", color: "text-dsa-red" },
  { id: "dp", name: "Dynamic Prog.", icon: <Grid size={18} />, path: "/learn/dp", color: "text-dsa-yellow" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const setActiveModule = useDSAStore((state) => state.setActiveModule);

  // Sync active module with URL
  useEffect(() => {
    const currentModule = modules.find((m) => pathname.includes(m.path));
    if (currentModule) {
      setActiveModule(currentModule.id as any);
    } else {
      setActiveModule(null);
    }
  }, [pathname, setActiveModule]);

  return (
    <aside className="w-64 h-full bg-white border-r-2 border-foreground/10 flex flex-col z-10 shadow-lg">
      <div className="p-6 border-b-2 border-foreground/10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-dsa-blue text-white p-1 sketch-border group-hover:rotate-6 transition-transform">
            <Home size={20} />
          </div>
          <h1 className="text-2xl font-black font-sans tracking-tight">DSAverse</h1>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-8">
        <div>
          <h3 className="text-sm font-hand text-foreground/50 uppercase tracking-widest mb-3 px-2">Data Structures</h3>
          <ul className="flex flex-col gap-2">
            {modules.map((mod) => {
              const isActive = pathname.includes(mod.path);
              return (
                <li key={mod.id}>
                  <Link
                    href={mod.path}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 text-lg font-medium rounded-lg transition-all",
                      isActive 
                        ? "bg-foreground/5 sketch-border translate-x-1" 
                        : "hover:bg-foreground/5 hover:translate-x-1"
                    )}
                  >
                    <span className={mod.color}>{mod.icon}</span>
                    {mod.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      
      <div className="p-4 border-t-2 border-foreground/10 font-hand text-center text-sm text-foreground/50">
        Notebook v1.0
      </div>
    </aside>
  );
}
