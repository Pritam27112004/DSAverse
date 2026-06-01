import Link from "next/link";
import { Play, Box, Workflow, Network, Layers, Repeat, Map as MapIcon, Share2, Grid as GridIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background dot-pattern flex flex-col items-center justify-center p-8 overflow-hidden relative">
      
      {/* Decorative floating background elements */}
      <div className="absolute top-20 left-[10%] opacity-20 transform -rotate-12 pointer-events-none">
        <Box size={100} className="text-dsa-blue" />
      </div>
      <div className="absolute bottom-40 right-[10%] opacity-20 transform rotate-12 pointer-events-none">
        <Network size={120} className="text-dsa-orange" />
      </div>
      <div className="absolute top-40 right-[15%] opacity-20 transform rotate-45 pointer-events-none">
        <Workflow size={80} className="text-dsa-purple" />
      </div>
      <div className="absolute bottom-20 left-[15%] opacity-20 transform -rotate-45 pointer-events-none">
        <Share2 size={90} className="text-dsa-green" />
      </div>

      <div className="max-w-5xl w-full flex flex-col items-center text-center z-10">
        
        <div className="mb-6 inline-block bg-white px-8 py-4 sketch-border-blue transform -rotate-2 shadow-lg">
          <h1 className="text-6xl sm:text-8xl font-hand font-bold text-dsa-blue tracking-wider">
            DSAverse
          </h1>
        </div>
        
        <p className="text-xl sm:text-2xl font-hand text-foreground/80 max-w-2xl mb-12 bg-white/50 backdrop-blur-sm p-4 sketch-border shadow-sm">
          The interactive, digital engineering notebook. Visually build, manipulate, and explore Data Structures and Algorithms without writing a single line of code.
        </p>

        <Link href="/learn/array">
          <button className="group flex items-center gap-3 bg-dsa-green text-white px-8 py-4 text-2xl font-hand font-bold sketch-border-green hover:bg-dsa-green/90 transition-all hover:scale-105 shadow-[4px_4px_0_0_#171717]">
            <Play fill="currentColor" /> Start Learning
          </button>
        </Link>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full">
          
          <div className="bg-white p-6 sketch-border shadow-sm flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-dsa-blue/10 flex items-center justify-center sketch-border-blue mb-4 text-dsa-blue">
              <Layers size={32} />
            </div>
            <h3 className="font-bold text-2xl font-hand mb-2">Data Structures</h3>
            <p className="text-sm text-foreground/60 font-medium">From simple Arrays and Stacks to complex Trees and Hash Maps.</p>
          </div>

          <div className="bg-white p-6 sketch-border shadow-sm flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-dsa-red/10 flex items-center justify-center sketch-border-red mb-4 text-dsa-red">
              <MapIcon size={32} />
            </div>
            <h3 className="font-bold text-2xl font-hand mb-2">Algorithms</h3>
            <p className="text-sm text-foreground/60 font-medium">Visualize Sorting, Searching, and Graph Traversals step-by-step.</p>
          </div>

          <div className="bg-white p-6 sketch-border shadow-sm flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-dsa-yellow/10 flex items-center justify-center sketch-border-yellow mb-4 text-dsa-orange">
              <GridIcon size={32} />
            </div>
            <h3 className="font-bold text-2xl font-hand mb-2">Advanced Paradigms</h3>
            <p className="text-sm text-foreground/60 font-medium">Master Dynamic Programming, Recursion, and Backtracking.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
