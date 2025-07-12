"use client";

import Link from "next/link";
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
    <header className="fixed bottom-0 left-0 z-50 w-full border-t bg-background/95 p-2 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:top-0 md:h-full md:w-16 md:border-r md:border-t-0 md:p-0 md:py-4">
      {/* Desktop Sidebar */}
      <TooltipProvider>
        <div className="hidden h-full flex-col items-center justify-between md:flex">
          <nav className="flex flex-col items-center gap-y-4 pt-4">
            {navItems.map((item, index) => (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {item.icon}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </nav>
          <div className="pb-4">
            <ThemeToggle />
          </div>
        </div>
      </TooltipProvider>

      {/* Mobile Bottom Bar */}
      <div className="flex w-full items-center justify-around md:hidden">
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {item.icon}
            <span className="text-[10px]">{item.label}</span>
          </Link>
        ))}
         <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
