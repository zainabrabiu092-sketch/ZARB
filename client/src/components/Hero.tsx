import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import profileImage from "@assets/generated_images/Professional_headshot_with_clean_background_ef3525dc.png";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center"
    >
      <Avatar className="w-36 h-36 mb-6 border-4 border-primary" data-testid="img-profile">
        <AvatarImage src={profileImage} alt="Zainab Profile Photo" />
        <AvatarFallback className="text-4xl bg-primary/20">ZR</AvatarFallback>
      </Avatar>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 max-w-4xl" data-testid="text-hero-title">
        Hi, I'm Zainab — Vibe Coding Specialist
      </h1>

      <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl leading-relaxed" data-testid="text-hero-description">
        I build, fix, and customize digital projects using modern tools like Replit, Cursor, Base44, Lovable, Emergent, and Claude.
      </p>

      <Button
        size="lg"
        className="rounded-full text-base font-bold"
        onClick={scrollToContact}
        data-testid="button-hire-me"
      >
        Hire Me
      </Button>
    </section>
  );
}
