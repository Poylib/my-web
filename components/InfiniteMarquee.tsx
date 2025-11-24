'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity, useAnimationFrame } from 'framer-motion';
import { wrap } from '@motionone/utils';

interface ParallaxTextProps {
  children: string;
  baseVelocity: number;
}

function ParallaxText({ children, baseVelocity = 100 }: ParallaxTextProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  /**
   * This is a magic wrapping for the length of the text - you
   * have to replace for wrapping that works for you or dynamically
   * calculate
   */
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    /**
     * This is what changes the direction of the scroll once we
     * switch scrolling directions.
     */
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  /**
   * The number of times to repeat the child text should be dynamic based on the size of the text and viewport.
   * For simplicity, we repeat it 4 times.
   */
  return (
    <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
      <motion.div className="font-bold uppercase text-6xl md:text-9xl flex flex-nowrap whitespace-nowrap" style={{ x }}>
        <span className="block mr-8 md:mr-24 text-zinc-800/50">{children} </span>
        <span className="block mr-8 md:mr-24 text-zinc-800/50">{children} </span>
        <span className="block mr-8 md:mr-24 text-zinc-800/50">{children} </span>
        <span className="block mr-8 md:mr-24 text-zinc-800/50">{children} </span>
      </motion.div>
    </div>
  );
}

export function InfiniteMarquee() {
  return (
    <section className="py-20 md:py-32 overflow-hidden bg-background relative z-10">
      <ParallaxText baseVelocity={-5}>Front-end • Creative • Developer •</ParallaxText>
      <div className="h-4 md:h-12"></div>
      <ParallaxText baseVelocity={5}>Accessibility • SEO • Performance •</ParallaxText>
    </section>
  );
}

