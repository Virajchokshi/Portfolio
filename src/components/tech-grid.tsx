import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GitMerge, Code } from "lucide-react";
import { ReactLogo } from "./icons/react-logo";
import { NextLogo } from "./icons/next-logo";
import { FirebaseLogo } from "./icons/firebase-logo";
import { TailwindLogo } from "./icons/tailwind-logo";
import { TypescriptLogo } from "./icons/typescript-logo";
import { FigmaLogo } from "./icons/figma-logo";

const technologies = [
  { name: "React", icon: <ReactLogo className="h-12 w-12" /> },
  { name: "Next.js", icon: <NextLogo className="h-12 w-12" /> },
  { name: "TypeScript", icon: <TypescriptLogo className="h-12 w-12" /> },
  { name: "Firebase", icon: <FirebaseLogo className="h-12 w-12" /> },
  { name: "Tailwind CSS", icon: <TailwindLogo className="h-12 w-12" /> },
  { name: "Figma", icon: <FigmaLogo className="h-12 w-12" /> },
  { name: "Git", icon: <GitMerge className="h-12 w-12 text-foreground/80" /> },
  { name: "HTML5 & CSS3", icon: <Code className="h-12 w-12 text-foreground/80" /> },
];

const TechGrid = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-8">Technologies I Use</h2>
      <TooltipProvider>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {technologies.map((tech) => (
            <Tooltip key={tech.name}>
              <TooltipTrigger asChild>
                <div className="flex justify-center items-center p-4 bg-card rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  {tech.icon}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{tech.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default TechGrid;
