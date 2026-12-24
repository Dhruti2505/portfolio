"use client";

import { animate, motion, MotionConfig, useInView, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useIntroDone } from "@/lib/intro";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      data-animate
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

type CountUpProps = { value: number; prefix: string; suffix: string };

export function CountUp({ value, prefix, suffix }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const introDone = useIntroDone();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || !introDone || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      delay: 0.5,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, introDone, reduced, value, prefix, suffix]);

  return <span ref={ref}>{`${prefix}${value}${suffix}`}</span>;
}

export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <div ref={ref} aria-hidden className="absolute bottom-0 left-[7px] top-3 w-px bg-line">
      <motion.div className="h-full w-px origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
    </div>
  );
}
