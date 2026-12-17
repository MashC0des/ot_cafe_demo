import { Preloader } from "@/components/Preloader";
import { HeroSection } from "@/components/HeroSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { SpacesSection } from "@/components/SpacesSection";
import { MenuMarqueeSection } from "@/components/MenuMarqueeSection";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VisitSection } from "@/components/VisitSection";

export default function HomePage() {
  return (
    <main className="relative w-full">
      <Preloader />
      <HeroSection />
      <PhilosophySection />
      <SpacesSection />
      <MenuMarqueeSection />
      <ExperiencesSection />
      <TestimonialsSection />
      <VisitSection />
    </main>
  );
}
