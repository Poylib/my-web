import { Hero } from '@/components/Hero';
import { AdvancedBentoGrid } from '@/components/AdvancedBentoGrid';
import { InfiniteMarquee } from '@/components/InfiniteMarquee';
import { ProcessSection } from '@/components/ProcessSection';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { CustomCursor } from '@/components/CustomCursor';
import { FloatingDock } from '@/components/FloatingDock';

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden bg-background selection:bg-white/10 selection:text-white">
      <AnimatedBackground />
      <CustomCursor />
      
      {/* Section 1: Hero - The "Bold Declaration" */}
      <section id="home">
        <Hero 
          headline="Crafting Interfaces" 
          subtext="Digital experiences that blend aesthetics with function."
        />
      </section>

      {/* Section 2: Infinite Marquee - "Hypnotic Flow" */}
      <InfiniteMarquee />

      {/* Section 3: Bento Grid - "Work & Story" */}
      <section id="work">
        <AdvancedBentoGrid />
      </section>

      {/* Section 4: Process - "Scrolltelling" */}
      <section id="process">
        <ProcessSection />
      </section>

      {/* Footer - "Parallax Reveal" */}
      <Footer />

      {/* Navigation */}
      <FloatingDock />
    </main>
  );
}
