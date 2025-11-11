import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Mail, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center" data-testid="text-contact-title">
          Contact Me
        </h2>

        <p className="text-lg text-muted-foreground mb-8 text-center" data-testid="text-contact-description">
          Let's work together. Fill the form or reach out directly through email or social media.
        </p>

        <Card className="bg-card/30 backdrop-blur-sm border-card-border">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background/50"
                  data-testid="input-name"
                />
              </div>

              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background/50"
                  data-testid="input-email"
                />
              </div>

              <div>
                <Textarea
                  placeholder="Your Message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/50 min-h-[120px]"
                  data-testid="input-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-full text-base font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/50"
                size="lg"
                data-testid="button-submit-contact"
              >
                <Send className="mr-2 h-4 w-4" />
                Hire Me Now
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span data-testid="text-email">zainabrabiu092@gmail.com</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
