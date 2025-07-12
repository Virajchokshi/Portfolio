import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Frontend Developer",
    duration: "Jan 2020 - Present",
    description: "Led the development of a new design system and component library in React, improving development velocity by 30%. Mentored junior developers and conducted code reviews.",
  },
  {
    company: "Web Innovators Co.",
    role: "Frontend Developer",
    duration: "Jun 2017 - Dec 2019",
    description: "Developed and maintained responsive web applications using Angular and Vue.js. Collaborated with UI/UX designers to translate mockups into functional user experiences.",
  },
  {
    company: "Digital Creations",
    role: "Junior Web Developer",
    duration: "May 2016 - May 2017",
    description: "Assisted in building websites for small businesses using HTML, CSS, and jQuery. Gained foundational experience in web development and client communication.",
  },
];

const WorkExperience = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-8">Work Experience</h2>
      <div className="relative max-w-3xl mx-auto pl-8">
        <div className="absolute left-0 h-full w-0.5 bg-border"></div>
        {experienceData.map((item, index) => (
          <div key={index} className="relative mb-8">
            <div className="absolute -left-0.5 top-1 h-3 w-3 rounded-full bg-primary transform -translate-x-1/2"></div>
            <Card className="ml-4 transition-all duration-300 hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{item.role}</CardTitle>
                    <CardDescription className="pt-1">{item.company}</CardDescription>
                  </div>
                  <div className="text-sm text-muted-foreground whitespace-nowrap">{item.duration}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
