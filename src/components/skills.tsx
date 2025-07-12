"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Server, Code, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code className="h-8 w-8 text-primary" />,
    skills: [
      { name: "React", proficiency: 90 },
      { name: "Next.js", proficiency: 85 },
      { name: "TypeScript", proficiency: 80 },
      { name: "Tailwind CSS", proficiency: 95 },
      { name: "Figma", proficiency: 75 },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="h-8 w-8 text-primary" />,
    skills: [
        { name: "Node.js", proficiency: 85 },
        { name: "Firebase", proficiency: 80 },
        { name: "Git", proficiency: 90 },
    ],
  },
  {
    title: "Databases",
    icon: <Database className="h-8 w-8 text-primary" />,
    skills: [
        { name: "SQL", proficiency: 75 },
        { name: "JavaScript", proficiency: 95 },
    ],
  },
];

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
    <section className="container mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        My Skills
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="h-full bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center gap-4">
                {category.icon}
                <CardTitle className="text-2xl font-semibold text-primary">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <p className="font-medium text-muted-foreground">{skill.name}</p>
                      <p className="text-sm text-primary">{skill.proficiency}%</p>
                    </div>
                    <Progress value={skill.proficiency} className="h-2"/>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
