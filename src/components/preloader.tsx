"use client";

const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background text-foreground">
      <div className="flex items-center justify-center text-5xl md:text-7xl font-mono font-bold text-primary">
        <span className="animate-pulse-fast" style={{ animationDelay: '0s' }}>&lt;</span>
        <span className="mx-1 animate-pulse-fast" style={{ animationDelay: '0.2s' }}>/</span>
        <span className="animate-pulse-fast" style={{ animationDelay: '0.4s' }}>&gt;</span>
      </div>
      <p className="mt-4 text-lg text-muted-foreground animate-pulse" style={{ animationDelay: '0.6s' }}>Loading Portfolio...</p>
    </div>
  );
};

export default Preloader;
