"use client";

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Instagram, ArrowDown } from "lucide-react";
import Link from 'next/link';

const roles = ["a Full Stack Developer", "a UI/UX Enthusiast", "a Tech Innovator"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const typingSpeed = isDeleting ? 75 : 150;
    const handleTyping = () => {
      const fullText = roles[roleIndex];
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
      } else {
        setText(fullText.substring(0, text.length + 1));
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);


  return (
    <div className="relative flex flex-col items-center justify-center text-center px-4">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Hi, I'm Darshan Patel
        </h1>
        <p className="text-xl sm:text-2xl text-muted-foreground min-h-[3rem]">
          I'm {text}
          <span className="animate-pulse">|</span>
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link href="#contact" passHref>
          <Button size="lg">Contact Me</Button>
        </Link>
        <Link href="#projects" passHref>
          <Button size="lg" variant="outline">View Projects</Button>
        </Link>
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

       <div className="absolute -bottom-20 hidden md:block">
         <Link href="#about" passHref>
          <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce cursor-pointer" />
         </Link>
       </div>
    </div>
  );
};

export default Hero;
