"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { profile } from "@/data/portfolio";
import { finishIntro, useIntroDone } from "@/lib/intro";

const INTRO_MS = 2100;
const skipEvents = ["keydown", "pointerdown", "wheel"] as const;
const slide = { duration: 0.8, ease: [0.76, 0, 0.24, 1] } as const;

export function Intro() {
  const done = useIntroDone();

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(finishIntro, INTRO_MS);
    skipEvents.forEach((name) => window.addEventListener(name, finishIntro, { passive: true }));
    return () => {
      clearTimeout(timer);
      skipEvents.forEach((name) => window.removeEventListener(name, finishIntro));
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="intro fixed inset-0 z-[100] grid place-items-center" aria-hidden exit="open">
          <motion.div className="absolute inset-x-0 top-0 h-[50.1%] bg-page" variants={{ open: { y: "-100%" } }} transition={slide} />
          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-page" variants={{ open: { y: "100%" } }} transition={slide} />
          <motion.div
            className="relative w-[min(92vw,30rem)] overflow-hidden rounded-xl border border-line bg-editor font-mono text-[0.8rem] min-[400px]:text-[0.9rem] sm:text-lg"
            variants={{ open: { scale: 2.4, opacity: 0 } }}
            transition={{ duration: 0.55, ease: "easeIn" }}
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm text-muted">
              <span className="size-2.5 rounded-full bg-[#d9596b]" />
              <span className="size-2.5 rounded-full bg-[#e9cf5f]" />
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="ml-2">page.tsx</span>
            </div>
            <div className="flex items-center gap-4 px-4 py-8">
              <span className="text-muted">1</span>
              <code className="intro-code border-r-2 border-accent">
                {"<"}
                <span className="text-accent">Portfolio</span> <span className="text-code-name">name</span>=
                <span className="text-code-string">&quot;{profile.firstName}&quot;</span>
                {" />"}
              </code>
            </div>
          </motion.div>
          <motion.p className="absolute bottom-10 text-sm text-muted" variants={{ open: { opacity: 0 } }}>
            Click or press any key to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
