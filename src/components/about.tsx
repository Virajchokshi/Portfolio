"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

const experience = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    date: "2022 - Present",
    location: "San Francisco, CA",
    responsibilities: [
      "Led development of a microservices-based e-commerce platform serving 100K+ users",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Mentored junior developers and conducted code reviews",
      "Architected scalable React applications with TypeScript and Node.js",
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    title: "Full Stack Developer",
    company: "StartupHub Inc",
    date: "2020 - 2022",
    location: "Remote",
    responsibilities: [
      "Built responsive web applications using React and Express.js",
      "Developed and maintained RESTful APIs for our client-facing application",
      "Collaborated with the design team to create a seamless user experience",
    ],
    technologies: ["React", "JavaScript", "Express.js", "MongoDB", "Heroku"],
  },
];

const About = () => {
  return (
    <section className="container mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        About Me
      </h2>
      <div className="flex flex-col items-center gap-16">
        <div className="relative h-48 w-48 flex-shrink-0 md:h-80 md:w-80">
          <Image
            src="https://placehold.co/400x400.png"
            alt="Darshan Patel"
            data-ai-hint="professional portrait"
            width={400}
            height={400}
            className="rounded-full border-4 border-primary object-cover shadow-lg"
          />
        </div>

        <Card className="w-full bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-semibold text-primary">
              Darshan Patel
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-base text-muted-foreground md:text-lg">
              I am a passionate and results-driven Full Stack Developer with a
              knack for creating dynamic and user-friendly web applications.
              My journey in tech started with a deep curiosity for how things
              work, which has evolved into a career where I get to build,
              innovate, and solve complex problems.
            </p>
            <Separator className="my-6" />
            <p className="text-base text-muted-foreground md:text-lg">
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

      <div className="mt-24">
        <h3 className="mb-12 text-center text-3xl font-bold text-foreground">
          Work Experience
        </h3>
        <div className="relative pl-6 md:pl-10 before:absolute before:left-2 md:before:left-4 before:top-2 before:h-full before:w-0.5 before:bg-border">
          {experience.map((job, index) => (
            <div key={index} className="relative mb-12">
              <div className="absolute -left-[1.35rem] md:-left-[2.1rem] top-1.5 h-8 w-8 rounded-full border-4 border-background bg-primary" />
              <Card className="bg-card/50 backdrop-blur transition-all duration-300 hover:shadow-primary/10">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <CardTitle className="text-xl md:text-2xl font-bold text-primary">
                        {job.title}
                      </CardTitle>
                      <p className="text-base md:text-lg font-medium text-primary/80">
                        {job.company}
                      </p>
                    </div>
                    <div className="text-left sm:text-right text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{job.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="mb-4 ml-6 list-disc space-y-2 text-muted-foreground">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
