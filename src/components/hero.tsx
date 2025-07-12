"use client";

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Instagram, ArrowDown } from "lucide-react";

const roles = ["a Full Stack Developer", "a UI/UX Enthusiast", "a Tech Innovator"];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(roles[0]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = roles[roleIndex];
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
      } else {
        setText(fullText.substring(0, text.length + 1));
      }

      if (!isDeleting && text === fullText) {
        // Pause at end
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles, typingSpeed]);


  return (
    <div className="relative flex flex-col items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Hi, I'm Darshan Patel
        </h1>
        <p className="text-2xl text-muted-foreground min-h-[3rem]">
          I'm {text}
          <span className="animate-pulse">|</span>
        </p>
      </div>

      <div className="mt-8 flex gap-4">
        <Button size="lg">Contact Me</Button>
        <Button size="lg" variant="outline">View Projects</Button>
      </div>

      <div className="mt-8 flex gap-6">
        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
          <Github size={24} />
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
          <Linkedin size={24} />
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
          <Twitter size={24} />
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
          <Instagram size={24} />
        </a>
      </div>

       <div className="absolute -bottom-20">
         <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
       </div>
    </div>
  );
};

export default Hero;
