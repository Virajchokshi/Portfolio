
"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ReactLogo } from "./icons/react-logo";
import { TypescriptLogo } from "./icons/typescript-logo";
import { TailwindLogo } from "./icons/tailwind-logo";
import { FigmaLogo } from "./icons/figma-logo";
import { NextLogo } from "./icons/next-logo";
import { NodeLogo } from "./icons/node-logo";
import { FirebaseLogo } from "./icons/firebase-logo";
import { GitLogo } from "./icons/git-logo";
import { MySqlLogo } from "./icons/mysql-logo";
import { JsLogo } from "./icons/js-logo";
import { Badge } from "./ui/badge";

interface Skill {
  name: string;
  proficiency: number;
  icon: JSX.Element;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      {
        name: "React",
        proficiency: 90,
        icon: <ReactLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "Next.js",
        proficiency: 85,
        icon: <NextLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "TypeScript",
        proficiency: 80,
        icon: <TypescriptLogo className="h-12 w-12" />,
      },
      {
        name: "JavaScript",
        proficiency: 95,
        icon: <JsLogo className="h-12 w-12" />,
      },
      {
        name: "Tailwind CSS",
        proficiency: 95,
        icon: <TailwindLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "Figma",
        proficiency: 75,
        icon: <FigmaLogo className="h-12 w-12" />,
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node.js",
        proficiency: 85,
        icon: <NodeLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "Firebase",
        proficiency: 80,
        icon: <FirebaseLogo className="h-12 w-12" />,
      },
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      {
        name: "MySQL",
        proficiency: 75,
        icon: <MySqlLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "Git",
        proficiency: 90,
        icon: <GitLogo className="h-12 w-12 text-primary" />,
      },
    ],
  },
];

const otherSkills = [
    "Python", "Flutter", "Core PHP", "Django", "TensorFlow",
    "Scikit-Learn", "MySQL", "Firebase", "OpenAI API", "HTML5", "CSS3", "JavaScript"
]

const SkillCircle = ({ skill }: { skill: Skill }) => {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="relative h-40 w-40 rounded-full bg-background p-2">
        <motion.div
          className="absolute inset-0 rounded-full border-[10px] border-border"
          style={{
            background: `conic-gradient(
              hsl(var(--primary)) ${skill.proficiency * 3.6}deg,
              transparent ${skill.proficiency * 3.6}deg
            )`,
          }}
          initial={{ rotate: -90 }}
          animate={{ rotate: -90 }}
        />
        <div className="absolute inset-[10px] rounded-full bg-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-card/50">
            {skill.icon}
          </div>
        </div>
      </div>
      <p className="text-lg font-semibold text-foreground">{skill.name}</p>
      <p className="text-md text-muted-foreground">{skill.proficiency}%</p>
    </div>
  );
};


const Skills = () => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            delay: i * 0.2,
            duration: 0.5,
            ease: "easeOut",
          },
        }),
      };

  return (
    <section className="container mx-auto max-w-7xl px-4 py-16">
      <h2 className="mb-16 text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        My Skills
      </h2>
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <div key={category.title} className="flex flex-col items-center gap-8">
            <h3 className="text-2xl font-bold text-primary">{category.title}</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {category.skills.map((skill) => (
                <SkillCircle key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-24">
        <h3 className="mb-8 text-center text-2xl font-bold text-primary">Other Technologies</h3>
        <div className="flex flex-wrap justify-center gap-4">
            {otherSkills.map(skill => (
                <Badge key={skill} variant="secondary" className="px-4 py-2 text-lg">
                    {skill}
                </Badge>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
