"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useIntroDone } from "@/lib/intro";
import { easeOut } from "./Motion";

const HOLD_MS = 2600;

export function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const introDone = useIntroDone();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!introDone || reduced) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), HOLD_MS);
    return () => clearInterval(timer);
  }, [introDone, reduced, words.length]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="relative inline-grid overflow-hidden rounded-2xl bg-solid px-[0.3em] pb-[0.12em] text-on-solid">
        {/* Every word is laid out in the same cell, so the pill never changes size. */}
        {words.map((word) => <span key={word} className="invisible col-start-1 row-start-1 whitespace-nowrap">{word}</span>)}
        <AnimatePresence initial={false}>
          <motion.span
            key={words[index]}
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ duration: 0.55, ease: easeOut }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}
