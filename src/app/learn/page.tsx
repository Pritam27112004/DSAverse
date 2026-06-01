export default function LearnPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center h-full">
      <h2 className="text-4xl font-hand text-dsa-blue mb-4 sketch-border-blue px-6 py-2 bg-white">
        Choose a module!
      </h2>
      <p className="text-xl text-foreground/70 max-w-lg">
        Select a Data Structure or Algorithm from the left sidebar to start your interactive learning journey.
      </p>
      
      {/* Decorative */}
      <div className="mt-12 flex gap-4 opacity-50">
        <div className="w-16 h-16 sketch-border-red border-4"></div>
        <div className="w-16 h-16 sketch-border-green border-4 rounded-full"></div>
        <div className="w-16 h-16 sketch-border-purple border-4 transform rotate-12"></div>
      </div>
    </div>
  );
}
