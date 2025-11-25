"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiFramer,
  SiNodedotjs 
} from "react-icons/si";

interface Capability {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  stat?: { value: number; suffix: string; label: string };
  variant: "icon" | "stat" | "text";
  colSpan?: number;
  rowSpan?: number;
}

const CAPABILITIES: Capability[] = [
  {
    id: "react",
    title: "React",
    description: "Modern UI architecture with Hooks & Context API",
    icon: <SiReact className="w-12 h-12" />,
    variant: "icon",
  },
  {
    id: "nextjs",
    title: "Next.js",
    description: "Server-side rendering & static site generation",
    icon: <SiNextdotjs className="w-12 h-12" />,
    variant: "icon",
  },
  {
    id: "years",
    title: "Experience",
    description: "Years of crafting high-performance web applications",
    stat: { value: 7, suffix: "+", label: "Years" },
    variant: "stat",
    rowSpan: 2,
  },
  {
    id: "typescript",
    title: "TypeScript",
    description: "Robust type-safe development workflow",
    icon: <SiTypescript className="w-12 h-12" />,
    variant: "icon",
  },
  {
    id: "approach",
    title: "Pixel Perfect",
    description: "Every detail matters. I obsess over the micro-interactions that make digital products feel alive.",
    variant: "text",
  },
  {
    id: "projects",
    title: "Projects",
    description: "Successfully delivered across various industries",
    stat: { value: 50, suffix: "+", label: "Projects" },
    variant: "stat",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    description: "Rapid UI development with utility-first classes",
    icon: <SiTailwindcss className="w-12 h-12" />,
    variant: "icon",
  },
  {
    id: "motion",
    title: "Framer Motion",
    description: "Complex animations & gesture-based interactions",
    icon: <SiFramer className="w-12 h-12" />,
    variant: "icon",
  },
  {
    id: "philosophy",
    title: "Design + Code",
    description: "Bridging the gap between creative vision and technical execution. I speak both languages fluently.",
    variant: "text",
    colSpan: 2,
  },
  {
    id: "node",
    title: "Node.js",
    description: "Scalable server-side JavaScript runtime",
    icon: <SiNodedotjs className="w-12 h-12" />,
    variant: "icon",
  },
];

export function CapabilityGrid() {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative py-32 w-full"
      id="capabilities"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[800px] h-[800px] bg-accent/5 rounded-full blur-[200px]" />
      </div>

      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="caption text-accent block mb-4">
            [ 03 / CAPABILITIES ]
          </span>
          <h2 className="heading-lg text-text-primary max-w-2xl">
            Tools & Expertise
          </h2>
        </motion.div>

        {/* Bento Grid - Custom Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[minmax(240px,auto)] gap-6">
          {/* Row 1 */}
          <BentoCard capability={CAPABILITIES[0]} index={0} />
          <BentoCard capability={CAPABILITIES[1]} index={1} />
          <BentoCard capability={CAPABILITIES[2]} index={2} className="md:row-span-2" />
          
          {/* Row 2 */}
          <BentoCard capability={CAPABILITIES[3]} index={3} />
          <BentoCard capability={CAPABILITIES[4]} index={4} />
          
          {/* Row 3 */}
          <BentoCard capability={CAPABILITIES[5]} index={5} />
          <BentoCard capability={CAPABILITIES[6]} index={6} />
          <BentoCard capability={CAPABILITIES[7]} index={7} />
          
          {/* Row 4 */}
          <BentoCard capability={CAPABILITIES[8]} index={8} className="md:col-span-2" />
          <BentoCard capability={CAPABILITIES[9]} index={9} />
        </div>
      </div>
    </section>
  );
}

interface BentoCardProps {
  capability: Capability;
  index: number;
  className?: string;
}

function BentoCard({ capability, index, className = "" }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      className={`relative group ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="h-full rounded-3xl bg-[#111] border border-white/10 p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-accent/50 hover:bg-[#161616]">
        {/* Corner Glow on Hover */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {capability.variant === "icon" && (
          <IconCard capability={capability} />
        )}

        {capability.variant === "stat" && (
          <StatCard capability={capability} isInView={isInView} />
        )}

        {capability.variant === "text" && (
          <TextCard capability={capability} />
        )}
      </div>
    </motion.div>
  );
}

function IconCard({ capability }: { capability: Capability }) {
  return (
    <>
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-text-muted group-hover:text-accent group-hover:bg-accent/10 transition-all duration-500">
        {capability.icon}
      </div>
      <div className="mt-8">
        <h3 className="font-display font-semibold text-2xl mb-2 text-text-primary group-hover:text-white transition-colors">
          {capability.title}
        </h3>
        <p className="text-base text-text-muted leading-relaxed group-hover:text-white/70 transition-colors">
          {capability.description}
        </p>
      </div>
    </>
  );
}

function StatCard({
  capability,
  isInView,
}: {
  capability: Capability;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);
  const targetValue = capability.stat?.value || 0;

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * targetValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, targetValue]);

  return (
    <>
      <div className="flex items-baseline gap-1">
        <span className="font-display text-7xl md:text-8xl font-bold text-accent leading-none tracking-tighter">
          {count}
        </span>
        <span className="text-3xl md:text-4xl text-accent font-bold">{capability.stat?.suffix}</span>
      </div>
      <div className="mt-auto">
        <h3 className="font-display font-semibold text-2xl mb-2 text-text-primary">
          {capability.stat?.label}
        </h3>
        <p className="text-base text-text-muted leading-relaxed">
          {capability.description}
        </p>
      </div>
    </>
  );
}

function TextCard({ capability }: { capability: Capability }) {
  return (
    <div className="flex flex-col h-full justify-center">
      <h3 className="font-display font-bold text-3xl mb-4 text-accent">
        {capability.title}
      </h3>
      <p className="text-lg text-text-muted leading-relaxed group-hover:text-white/80 transition-colors">
        {capability.description}
      </p>
    </div>
  );
}
