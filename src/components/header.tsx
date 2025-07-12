"use client";

import { Home, User, Briefcase, Code, Mail } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { icon: <Home />, label: "Home", href: "#home" },
  { icon: <User />, label: "About", href: "#about" },
  { icon: <Briefcase />, label: "Projects", href: "#projects" },
  { icon: <Code />, label: "Skills", href: "#skills" },
  { icon: <Mail />, label: "Contact", href: "#contact" },
];

const Header = () => {
  return (
    <TooltipProvider>
      <header className="fixed bottom-0 left-0 z-50 flex w-full flex-row items-center justify-between border-t bg-background/95 p-2 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:top-0 md:h-full md:w-16 md:flex-col md:border-r md:border-t-0 md:py-4">
        <div className="flex flex-row items-center gap-x-4 md:flex-col md:gap-y-4">
          <nav className="flex flex-row items-center gap-x-2 md:flex-col md:gap-y-4">
            {navItems.map((item, index) => (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <a
                    href={item.href}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {item.icon}
                  </a>
                </TooltipTrigger>
                <TooltipContent side="right" className="hidden md:block">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </nav>
        </div>
        <div className="mr-2 md:mr-0">
         <ThemeToggle />
        </div>
      </header>
    </TooltipProvider>
  );
};

export default Header;
