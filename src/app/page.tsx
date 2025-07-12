"use client";

import Header from "@/components/header";
import Hero from "@/components/hero";
import ParticleBackground from "@/components/particle-background";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <ParticleBackground />
      <div className="flex flex-1">
        <Header />
        <main className="flex-1 flex items-center justify-center pl-16">
          <Hero />
        </main>
      </div>
    </div>
  );
}
