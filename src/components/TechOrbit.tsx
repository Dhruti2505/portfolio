"use client";

import { useAnimationFrame, useInView, useReducedMotion, type MotionValue } from "motion/react";
import { useRef } from "react";
import { TechGlyph, type TechName } from "./icons";

const tools: TechName[] = ["React", "Next.js", "TypeScript", "Node.js", "Socket.IO"];
const SECONDS_PER_LAP = 22;
const START_ANGLE = 0.35;

// cqw/cqh keep the ellipse sized to the portrait box; z-index 10 is the photo.
function place(index: number, turn: number, shift = 0) {
  const angle = START_ANGLE + (index / tools.length + turn) * Math.PI * 2;
  const depth = Math.sin(angle);
  const x = (Math.cos(angle) * 52).toFixed(2);
  const y = (depth * 9 - Math.cos(angle) * 7).toFixed(2);
  return {
    transform: `translate(calc(${x}cqw + ${shift.toFixed(1)}px), ${y}cqh) scale(${(0.85 + depth * 0.2).toFixed(3)})`,
    opacity: (0.75 + depth * 0.25).toFixed(3),
    zIndex: depth > 0 ? "20" : "0",
  };
}

export function TechOrbit({ shift }: { shift: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const turn = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced || !ref.current) return;
    turn.current += delta / 1000 / SECONDS_PER_LAP;
    [...ref.current.children].forEach((node, i) => {
      Object.assign((node as HTMLElement).style, place(i, turn.current, shift.get() * -2));
    });
  });

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      {tools.map((name, i) => (
        <span
          key={name}
          style={place(i, 0)}
          className="absolute left-[calc(50%-1.5rem)] top-[62%] grid size-12 place-items-center rounded-full border border-accent/30 bg-orbit text-accent"
        >
          <TechGlyph name={name} />
        </span>
      ))}
    </div>
  );
}
