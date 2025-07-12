"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import ParticleBackground from "@/components/particle-background";
import Preloader from "@/components/preloader";
import AnimatedSection from "@/components/animated-section";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (typeof window !== 'undefined') {
        document.body.style.overflow = 'auto';
      }
    }, 2500);

    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      clearTimeout(timer);
      if (typeof window !== 'undefined') {
        document.body.style.overflow = 'auto';
      }
    };
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="flex flex-col pb-20 md:pb-0">
      <ParticleBackground />
      <Header />
      <main className="md:ml-16">
        <AnimatedSection id="home" className="min-h-screen flex items-center justify-center">
          <Hero />
        </AnimatedSection>
        <AnimatedSection id="about" className="min-h-screen flex items-center justify-center p-4 md:p-8">
          <About />
        </AnimatedSection>
        <AnimatedSection id="projects" className="min-h-screen flex items-center justify-center p-4 md:p-8">
          <Projects />
        </AnimatedSection>
        <AnimatedSection id="skills" className="min-h-screen flex items-center justify-center p-4 md:p-8">
          <Skills />
        </AnimatedSection>
        <AnimatedSection id="contact" className="min-h-screen flex items-center justify-center p-4 md:p-8">
          <Contact />
        </AnimatedSection>
      </main>
    </div>
  );
}
