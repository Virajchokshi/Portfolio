// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const programmingWords = [
      "<html>", "CSS", "JavaScript", "React", "Next.js", "Node.js", "SQL",
      "<div>", "<span>", "const", "let", "() =>", "import", "export", "API",
      "Git", "TypeScript", "Props", "State", "useEffect", "useState", "<a>"
    ];
    const fontSize = 18;
    const columns = Math.floor(width / (fontSize * 2)); 

    const drops = [];
    const dropWords = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -height; 
      dropWords[i] = programmingWords[Math.floor(Math.random() * programmingWords.length)];
    }

    function draw() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "hsl(var(--primary))";
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const text = dropWords[i];
        ctx.fillText(text, i * fontSize * 2, drops[i]);
        
        drops[i] += fontSize; 

        if (drops[i] > height) {
          drops[i] = 0;
          dropWords[i] = programmingWords[Math.floor(Math.random() * programmingWords.length)];
        }
      }
    }
    
    let animationFrameId;
    const animate = () => {
        draw();
        animationFrameId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    animate();
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 h-full w-full bg-background opacity-50"
    />
  );
};

export default ParticleBackground;
