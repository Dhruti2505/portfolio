"use client";

import { CodeXml, Rocket, Search } from "lucide-react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { process } from "@/data/portfolio";
import { Reveal } from "./Motion";

const icons = { understand: Search, build: CodeXml, ship: Rocket };
const PATH = "M0 95C50 95 95 40 167 40S400 110 500 110S735 40 833 40S955 80 1000 80";
// Matches where PATH passes the middle of each column, in % of the 1000 × 150 drawing.
const stops = ["left-[16.7%] top-[26.7%]", "left-1/2 top-[73.3%]", "left-[83.3%] top-[26.7%]"];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });

  return (
    <section id="process" data-inspect="Process" className="wrap py-20 lg:py-28">
      <Reveal className="max-w-xl">
        <h2 className="text-4xl font-bold sm:text-5xl">How I work</h2>
        <p className="mt-4 text-lg text-muted">Three steps from a first idea to a product people use.</p>
      </Reveal>
      <div ref={ref} className="mt-12">
        <div className="relative hidden md:block" aria-hidden>
          <svg viewBox="0 0 1000 150" className="w-full" fill="none" strokeLinecap="round">
            <path d={PATH} stroke="var(--line)" strokeWidth="4" />
            <motion.path d={PATH} stroke="var(--solid)" strokeWidth="6" style={{ pathLength: reduced ? 1 : scrollYProgress }} />
          </svg>
          {process.map(({ icon, title }, i) => {
            const Icon = icons[icon];
            return (
              <span key={title} className={`absolute grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-page bg-solid text-on-solid ${stops[i]}`}>
                <Icon size={26} />
              </span>
            );
          })}
        </div>
        <ol className="grid gap-8 md:grid-cols-3">
          {process.map(({ icon, title, text }, i) => {
            const Icon = icons[icon];
            return (
              <li key={title}>
                <Reveal delay={i * 0.12} className="flex gap-5 md:block md:px-6 md:text-center">
                  <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-solid text-on-solid md:hidden"><Icon size={24} /></span>
                  <div>
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-soft">{text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
