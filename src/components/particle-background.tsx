// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width, height;
    const programmingWords = [
      "<html>", "CSS", "JavaScript", "React", "Next.js", "Node.js", "SQL",
      "<div>", "<span>", "const", "let", "() =>", "import", "export", "API",
      "Git", "TypeScript", "Props", "State", "useEffect", "useState", "<a>"
    ];
    const fontSize = 16;
    let particles = [];
    const particleCount = 50;

    const initialize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5, // Slower speed
          vy: (Math.random() - 0.5) * 0.5, // Slower speed
          text: programmingWords[Math.floor(Math.random() * programmingWords.length)],
        });
      }
    };
    
    initialize();

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
      ctx.fillStyle = `hsl(${primaryColor})`;
      ctx.font = `${fontSize}px monospace`;
      ctx.globalAlpha = 0.7;

      particles.forEach(p => {
        ctx.fillText(p.text, p.x, p.y);
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      // Connect particles
      ctx.strokeStyle = `hsl(${primaryColor})`;
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.2;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    }
    
    let animationFrameId;
    const animate = () => {
        draw();
        animationFrameId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      cancelAnimationFrame(animationFrameId);
      initialize();
      animate();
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
      className="fixed inset-0 -z-10 h-full w-full bg-background opacity-20 dark:opacity-20"
    />
  );
};

export default ParticleBackground;