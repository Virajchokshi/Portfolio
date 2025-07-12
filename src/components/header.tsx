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
      <header className="fixed left-0 top-0 z-50 flex h-full w-16 flex-col items-center justify-between border-r bg-background/95 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex flex-col items-center gap-y-4">
          <nav className="flex flex-col items-center gap-y-4">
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
                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </nav>
        </div>
        <ThemeToggle />
      </header>
    </TooltipProvider>
  );
};

export default Header;
