"use client";

const LoadingScreen = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative h-16 w-16">
          <div className="absolute left-0 top-0 h-full w-full animate-spin rounded-full border-4 border-dashed border-primary"></div>
          <div className="absolute left-0 top-0 h-full w-full animate-[spin_1.5s_linear_infinite] rounded-full border-4 border-dotted border-accent opacity-75"></div>
        </div>
        <p className="text-lg font-medium text-foreground">Loading Portfolio...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
