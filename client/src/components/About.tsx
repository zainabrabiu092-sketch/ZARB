import { CheckCircle2 } from "lucide-react";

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

        <p className="text-lg text-foreground mb-6 max-w-3xl mx-auto">I focus on:</p>

        <div className="grid sm:grid-cols-2 gap-3 mb-8 max-w-2xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-left bg-card/30 backdrop-blur-sm p-3 rounded-lg border border-card-border hover-elevate"
              data-testid={`text-skill-${index}`}
            >
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-foreground">{skill}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <strong className="text-foreground">Tools I use:</strong>
          {tools.map((tool, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30"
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
