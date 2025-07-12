
"use client";

import { motion } from "framer-motion";
import { ReactLogo } from "./icons/react-logo";
import { NextLogo } from "./icons/next-logo";
import { NodeLogo } from "./icons/node-logo";
import { MySqlLogo } from "./icons/mysql-logo";
import { JsLogo } from "./icons/js-logo";
import { HtmlCssLogo } from "./icons/html-css-logo";
import { RestApiLogo } from "./icons/rest-api-logo";
import { PhpLogo } from "./icons/php-logo";
import { JavaLogo } from "./icons/java-logo";
import { PostgresqlLogo } from "./icons/postgresql-logo";
import { AwsLogo } from "./icons/aws-logo";
import { MongodbLogo } from "./icons/mongodb-logo";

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
        name: "HTML/CSS",
        proficiency: 95,
        icon: <HtmlCssLogo className="h-12 w-12" />,
      },
      {
        name: "JavaScript",
        proficiency: 90,
        icon: <JsLogo className="h-12 w-12" />,
      },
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
        name: "REST API",
        proficiency: 90,
        icon: <RestApiLogo className="h-12 w-12 text-primary" />,
      },
      {
        name: "Core PHP",
        proficiency: 75,
        icon: <PhpLogo className="h-12 w-12" />,
      },
      {
        name: "Java",
        proficiency: 70,
        icon: <JavaLogo className="h-12 w-12" />,
      },
    ],
  },
  {
    title: "Databases & DevOps",
    skills: [
      {
        name: "MySQL",
        proficiency: 85,
        icon: <MySqlLogo className="h-12 w-12" />,
      },
      {
        name: "PostgreSQL",
        proficiency: 80,
        icon: <PostgresqlLogo className="h-12 w-12" />,
      },
       {
        name: "MongoDB",
        proficiency: 75,
        icon: <MongodbLogo className="h-12 w-12" />,
      },
      {
        name: "AWS",
        proficiency: 70,
        icon: <AwsLogo className="h-12 w-12" />,
      },
    ],
  },
];

const SkillCircle = ({ skill }: { skill: Skill }) => {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="relative h-32 w-32 md:h-40 md:w-40 rounded-full bg-background p-2">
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
          <div className="relative flex h-24 w-24 md:h-32 md:w-32 items-center justify-center rounded-full bg-card/50">
            {skill.icon}
          </div>
        </div>
      </div>
      <p className="text-base md:text-lg font-semibold text-foreground">{skill.name}</p>
      <p className="text-sm md:text-md text-muted-foreground">{skill.proficiency}%</p>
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
    </section>
  );
};

export default Skills;
