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
  gridArea: string;
  variant: "icon" | "stat" | "text" | "visual";
}

const CAPABILITIES: Capability[] = [
  {
    id: "react",
    title: "React",
    description: "Component architecture & hooks",
    icon: <SiReact className="w-12 h-12" />,
    gridArea: "1 / 1 / 2 / 2",
    variant: "icon",
  },
  {
    id: "nextjs",
    title: "Next.js",
    description: "Full-stack React framework",
    icon: <SiNextdotjs className="w-12 h-12" />,
    gridArea: "1 / 2 / 2 / 3",
    variant: "icon",
  },
  {
    id: "years",
    title: "Experience",
    description: "Years of crafting digital experiences",
    stat: { value: 7, suffix: "+", label: "Years" },
    gridArea: "1 / 3 / 3 / 4",
    variant: "stat",
  },
  {
    id: "typescript",
    title: "TypeScript",
    description: "Type-safe development",
    icon: <SiTypescript className="w-12 h-12" />,
    gridArea: "2 / 1 / 3 / 2",
    variant: "icon",
  },
  {
    id: "approach",
    title: "Pixel Perfect",
    description: "Every detail matters. I obsess over the micro-interactions that make digital products feel alive.",
    gridArea: "2 / 2 / 3 / 3",
    variant: "text",
  },
  {
    id: "projects",
    title: "Projects",
    description: "Successfully delivered",
    stat: { value: 50, suffix: "+", label: "Projects" },
    gridArea: "3 / 1 / 4 / 2",
    variant: "stat",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    description: "Utility-first styling",
    icon: <SiTailwindcss className="w-12 h-12" />,
    gridArea: "3 / 2 / 4 / 3",
    variant: "icon",
  },
  {
    id: "motion",
    title: "Framer Motion",
    description: "Animation & gestures",
    icon: <SiFramer className="w-12 h-12" />,
    gridArea: "3 / 3 / 4 / 4",
    variant: "icon",
  },
  {
    id: "philosophy",
    title: "Design + Code",
    description: "Bridging the gap between creative vision and technical execution. I speak both languages fluently.",
    gridArea: "4 / 1 / 5 / 3",
    variant: "text",
  },
  {
    id: "node",
    title: "Node.js",
    description: "Server-side JavaScript",
    icon: <SiNodedotjs className="w-12 h-12" />,
    gridArea: "4 / 3 / 5 / 4",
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
        <div className="w-[800px] h-[800px] bg-accent/3 rounded-full blur-[200px]" />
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

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CAPABILITIES.map((capability, index) => (
            <BentoCard
              key={capability.id}
              capability={capability}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface BentoCardProps {
  capability: Capability;
  index: number;
}

function BentoCard({ capability, index }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={cardRef}
      className="relative group"
      style={{
        gridArea: capability.gridArea,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="h-full min-h-[180px] rounded-2xl glass glass-hover p-6 flex flex-col justify-between overflow-hidden">
        {/* Corner Glow on Hover */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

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
      <motion.div
        className="text-text-muted group-hover:text-accent transition-colors duration-500"
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {capability.icon}
      </motion.div>
      <div>
        <h3 className="font-display font-semibold text-lg mb-1">
          {capability.title}
        </h3>
        <p className="text-sm text-text-muted">{capability.description}</p>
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

      // Easing function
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
        <span className="font-display text-6xl md:text-7xl font-bold text-accent">
          {count}
        </span>
        <span className="text-3xl text-accent">{capability.stat?.suffix}</span>
      </div>
      <div>
        <h3 className="font-display font-semibold text-lg mb-1">
          {capability.stat?.label}
        </h3>
        <p className="text-sm text-text-muted">{capability.description}</p>
      </div>
    </>
  );
}

function TextCard({ capability }: { capability: Capability }) {
  return (
    <>
      <h3 className="font-display font-semibold text-xl text-accent">
        {capability.title}
      </h3>
      <p className="body-md text-text-muted leading-relaxed">
        {capability.description}
      </p>
    </>
  );
}

