import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Portfolio() {
  const projects = [
    {
      title: "Replit Debugging Fix",
      description: "Debugged a broken Replit project and made it run smoothly.",
      tools: ["Replit", "Cursor"],
    },
    {
      title: "Custom Vibe Coding Interface",
      description: "Built a clean interface for a mini dashboard. Responsive, lightweight, editable.",
      tools: ["Replit", "Base44", "Emergent"],
    },
    {
      title: "Script Cleanup + Optimization",
      description: "Took a messy script, cleaned and optimized it for speed and readability.",
      tools: ["Cursor", "Lovable", "Replit"],
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center" data-testid="text-portfolio-title">
          Portfolio
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2 transition-all duration-300 bg-card/30 backdrop-blur-sm border-card-border flex flex-col"
              data-testid={`card-project-${index}`}
            >
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-foreground/80 mb-4">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  <strong className="text-sm text-muted-foreground">Tools:</strong>
                  {project.tools.map((tool, toolIndex) => (
                    <Badge
                      key={toolIndex}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-primary/30"
                      data-testid={`badge-tool-${index}-${toolIndex}`}
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="default"
                  className="w-full rounded-full"
                  data-testid={`button-view-project-${index}`}
                >
                  View Project
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
