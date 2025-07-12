
'use client';

import { useEffect } from 'react';

const AnimatedBackground = () => {
  useEffect(() => {
    // Helper to add RGB values for primary and accent colors for the gradient
    const style = document.createElement('style');
    style.innerHTML = `
    :root {
      --primary-rgb: 250 50% 60%;
      --accent-rgb: 50 100% 85%;
    }
    .dark {
      --primary-rgb: 250 60% 70%;
      --accent-rgb: 50 100% 75%;
    }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-background">
      <div className="relative h-full w-full">
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(var(--primary-rgb),0.3),rgba(255,255,255,0))] animate-move-blob-1"></div>
        <div className="absolute bottom-[-10%] right-[-20%] top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(var(--accent-rgb),0.2),rgba(255,255,255,0))] animate-move-blob-2"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
