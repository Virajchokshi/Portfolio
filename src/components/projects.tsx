"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce site with product listings, a shopping cart, and a secure checkout process. Built with Next.js and Stripe.",
    image: "https://placehold.co/600x400.png",
    imageHint: "online store",
    tags: ["Next.js", "React", "Stripe", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task manager with drag-and-drop functionality, real-time updates, and user authentication. Powered by Firebase.",
    image: "https://placehold.co/600x400.png",
    imageHint: "kanban board",
    tags: ["React", "Firebase", "Zustand", "ShadCN"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "This very portfolio website, designed to be modern, responsive, and showcase my skills and projects effectively.",
    image: "https://placehold.co/600x400.png",
    imageHint: "portfolio website",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "#",
    live: "#",
  },
   {
    title: "Weather Dashboard",
    description:
      "A sleek weather dashboard that provides real-time weather data for any city, using the OpenWeatherMap API.",
    image: "https://placehold.co/600x400.png",
    imageHint: "weather app",
    tags: ["React", "API", "CSS Modules"],
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section className="container mx-auto max-w-7xl px-4 py-16">
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        My Projects
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col overflow-hidden bg-card/50 transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
            <CardHeader>
              <div className="relative h-56 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  data-ai-hint={project.imageHint}
                  fill
                  className="rounded-t-lg object-cover"
                />
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-6">
              <CardTitle className="mb-2 text-2xl font-semibold text-primary">{project.title}</CardTitle>
              <CardDescription className="flex-grow text-muted-foreground">
                {project.description}
              </CardDescription>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="p-6">
              <div className="flex w-full justify-end gap-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon">
                    <Github />
                  </Button>
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="icon">
                    <ExternalLink />
                  </Button>
                </a>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
