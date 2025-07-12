"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import WorkExperience from "@/components/work-experience";
import TechGrid from "@/components/tech-grid";
import AiDescriptionGenerator from "@/components/ai-description-generator";
import LoadingScreen from "@/components/loading-screen";
import { Footer } from "@/components/footer";
import AnimatedBackground from "@/components/animated-background";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // Simulate loading time

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex min-h-screen flex-col relative z-10">
      <AnimatedBackground />
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid gap-12 md:gap-20">
            <section style={{ animationDelay: '100ms' }} className="animate-fade-in opacity-0">
              <Hero />
            </section>
            <section style={{ animationDelay: '200ms' }} className="animate-fade-in opacity-0">
              <AiDescriptionGenerator />
            </section>
            <section style={{ animationDelay: '300ms' }} className="animate-fade-in opacity-0">
              <WorkExperience />
            </section>
            <section style={{ animationDelay: '400ms' }} className="animate-fade-in opacity-0">
              <TechGrid />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
