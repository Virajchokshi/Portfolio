"use client";

import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ReactLogo } from "@/components/icons/react-logo";
import { NextLogo } from "@/components/icons/next-logo";
import { TypescriptLogo } from "@/components/icons/typescript-logo";
import { TailwindLogo } from "@/components/icons/tailwind-logo";
import { FigmaLogo } from "@/components/icons/figma-logo";
import { FirebaseLogo } from "@/components/icons/firebase-logo";
import { Code, Database, Server, GitBranch } from 'lucide-react';

const skills = [
  { name: "React", icon: <ReactLogo className="h-16 w-16" />, category: "Frontend" },
  { name: "Next.js", icon: <NextLogo className="h-16 w-16 text-foreground" />, category: "Frontend" },
  { name: "TypeScript", icon: <TypescriptLogo className="h-16 w-16" />, category: "Languages" },
  { name: "Tailwind CSS", icon: <TailwindLogo className="h-16 w-16 text-cyan-400" />, category: "Frontend" },
  { name: "Figma", icon: <FigmaLogo className="h-16 w-16" />, category: "Design" },
  { name: "Firebase", icon: <FirebaseLogo className="h-16 w-16" />, category: "Backend" },
  { name: "Node.js", icon: <Server className="h-16 w-16 text-green-500" />, category: "Backend" },
  { name: "SQL", icon: <Database className="h-16 w-16 text-blue-400" />, category: "Backend" },
  { name: "JavaScript", icon: <Code className="h-16 w-16 text-yellow-400" />, category: "Languages" },
  { name: "Git", icon: <GitBranch className="h-16 w-16 text-orange-600" />, category: "Tools" },
];

const Skills = () => {
  const iconVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="container mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Technologies I Use
      </h2>
      <TooltipProvider>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              custom={i}
              variants={iconVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col items-center gap-4"
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-card/50 p-4 transition-all duration-300 hover:bg-accent hover:shadow-lg hover:scale-110">
                    {skill.icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{skill.name}</p>
                </TooltipContent>
              </Tooltip>
               <p className="text-sm font-medium text-muted-foreground">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </TooltipProvider>
    </section>
  );
};

export default Skills;
