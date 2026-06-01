import Sidebar from "@/components/layout/Sidebar";
import RightPanel from "@/components/layout/RightPanel";

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col relative overflow-hidden bg-white/50 m-4 sketch-border border-4 z-0">
        {children}
      </main>
      <RightPanel />
    </div>
  );
}
