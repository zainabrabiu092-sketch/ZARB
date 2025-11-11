import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Code2, Bug, Palette, FileEdit, Zap, Layout } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: "Replit App Creation",
      description: "Build simple, functional Replit apps with clean structure and easy customization.",
    },
    {
      icon: Bug,
      title: "Replit Debugging",
      description: "Fix bugs, errors, and broken logic fast and efficiently.",
    },
    {
      icon: Palette,
      title: "Vibe Coding Customization",
      description: "Improve existing projects with clean workflow and coding tools.",
    },
    {
      icon: FileEdit,
      title: "Script Fixing",
      description: "Correct scripts, remove errors, and optimize code for stability.",
    },
    {
      icon: Zap,
      title: "Simple Automations",
      description: "Create small automations to save time and handle repeated tasks.",
    },
    {
      icon: Layout,
      title: "Website / Dashboard Setup",
      description: "Build lightweight, responsive dashboards or websites ready for upgrades.",
    },
  ];

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center" data-testid="text-services-title">
          Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover-elevate active-elevate-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(155,89,182,0.3)] bg-card/30 backdrop-blur-sm border-card-border hover:border-primary/50"
                data-testid={`card-service-${index}`}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/80">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
