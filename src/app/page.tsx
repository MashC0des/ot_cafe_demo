import { HeroSection } from "@/components/HeroSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { MenuMarqueeSection } from "@/components/MenuMarqueeSection";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { VisitSection } from "@/components/VisitSection";

export default function HomePage() {
  return (
    <main className="relative w-full">
      <HeroSection />
      <PhilosophySection />
      <MenuMarqueeSection />
      <ExperiencesSection />
      <VisitSection />
    </main>
  );
}
