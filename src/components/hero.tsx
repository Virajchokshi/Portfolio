import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Hero = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        Welcome to My Portfolio
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
        A passionate developer dedicated to building beautiful, functional, and user-centric web applications. Explore my work and get in touch!
      </p>
      <div className="mt-8">
        <Button asChild size="lg">
          <a href="/placeholder-cv.pdf" download="cv.pdf">
            <Download className="mr-2 h-5 w-5" />
            Download CV
          </a>
        </Button>
      </div>
    </div>
  );
};

export default Hero;
