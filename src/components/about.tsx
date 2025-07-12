"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const About = () => {
  return (
    <section className="container mx-auto max-w-5xl px-4 py-16 text-center">
      <h2 className="mb-12 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        About Me
      </h2>
      <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-16">
        <div className="relative h-64 w-64 flex-shrink-0 md:h-80 md:w-80">
          <Image
            src="https://placehold.co/400x400.png"
            alt="Darshan Patel"
            data-ai-hint="professional portrait"
            width={400}
            height={400}
            className="rounded-full border-4 border-primary object-cover shadow-lg"
          />
        </div>
        <div className="flex-grow text-left">
          <Card className="bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-3xl font-semibold text-primary">
                Darshan Patel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">
                I am a passionate and results-driven Full Stack Developer with a
                knack for creating dynamic and user-friendly web applications.
                My journey in tech started with a deep curiosity for how things
                work, which has evolved into a career where I get to build,
                innovate, and solve complex problems.
              </p>
              <Separator className="my-6" />
              <p className="text-lg text-muted-foreground">
                With a strong foundation in both front-end and back-end
                technologies, I thrive on turning ideas into reality. I'm a firm
                believer in clean code, elegant design, and continuous
                learning. When I'm not coding, you can find me exploring new
                tech trends, contributing to open-source projects, or enjoying a
                good cup of coffee.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
