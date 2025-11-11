import { CheckCircle2, Code2, Zap, Target } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function About() {
  const skills = [
    "Replit project setup",
    "Debugging and fixing errors",
    "Custom script edits",
    "Small automations",
    "Fast project adjustments",
    "Clean, modern interface structure",
  ];

  const tools = ["Replit", "Cursor", "Base44", "Lovable", "Emergent", "Claude"];

  const approaches = [
    {
      icon: Code2,
      title: "Smart Tool Integration",
      description: "I leverage cutting-edge AI-powered development tools to accelerate project delivery without compromising quality. Every tool is chosen strategically to maximize efficiency.",
    },
    {
      icon: Zap,
      title: "Rapid Problem Solving",
      description: "Speed matters. I specialize in quick turnarounds—whether it's fixing critical bugs, implementing new features, or optimizing existing code. No project sits idle.",
    },
    {
      icon: Target,
      title: "Clean & Maintainable Code",
      description: "Vibe Coding isn't just about speed—it's about writing clean, readable, and maintainable code that others can understand and build upon. Quality is non-negotiable.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-about-title">
          About Me
        </h2>

        <p className="text-lg text-foreground mb-4 max-w-3xl mx-auto" data-testid="text-about-intro">
          My name is <strong className="text-primary">Rabiu Zainab</strong>, and I specialize in{" "}
          <strong className="text-primary">Vibe Coding</strong> — a flexible, creative style of building and fixing
          digital projects using smart tools and clean code methods.
        </p>

        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
          Unlike traditional development that can take weeks, I use a modern workflow combining AI assistants, 
          rapid prototyping platforms, and proven frameworks to deliver functional solutions in hours or days. 
          This approach is perfect for startups, small businesses, and individuals who need quality work fast.
        </p>

        <h3 className="text-2xl font-bold mb-6 text-primary">My Workflow & Skills</h3>

        <div className="grid sm:grid-cols-2 gap-3 mb-12 max-w-2xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-left bg-card/30 backdrop-blur-sm p-3 rounded-lg border border-card-border hover-elevate transition-all duration-300"
              data-testid={`text-skill-${index}`}
            >
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-foreground">{skill}</span>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mb-6 text-primary">What Makes Vibe Coding Unique</h3>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {approaches.map((approach, index) => {
            const Icon = approach.icon;
            return (
              <Card
                key={index}
                className="bg-card/30 backdrop-blur-sm border-card-border hover-elevate active-elevate-2 transition-all duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3 mx-auto">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{approach.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/80">
                    {approach.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <strong className="text-foreground">Tools I use:</strong>
          {tools.map((tool, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30 hover-elevate transition-all duration-300 cursor-default"
              data-testid={`text-tool-${index}`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
