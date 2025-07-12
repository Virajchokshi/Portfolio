"use client";

import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Contact from "@/components/contact";
import ParticleBackground from "@/components/particle-background";

export default function Home() {
  return (
    <div className="flex flex-col">
      <ParticleBackground />
      <Header />
      <main className="ml-16">
        <div id="home" className="min-h-screen flex items-center justify-center">
          <Hero />
        </div>
        <div id="about" className="min-h-screen flex items-center justify-center p-8">
          <About />
        </div>
        <div id="projects" className="min-h-screen flex items-center justify-center p-8">
          <Projects />
        </div>
        <div id="skills" className="min-h-screen flex items-center justify-center p-8">
          <Skills />
        </div>
        <div id="contact" className="min-h-screen flex items-center justify-center p-8">
          <Contact />
        </div>
      </main>
    </div>
  );
}
