"use client";

import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { gazeOffset } from "@/lib/gaze";

export type Attention = "chat" | "cv" | null;

const EYES = [{ x: 25.5, y: 25 }, { x: 41, y: 25 }];
const AHEAD = { x: 1.5, y: 0.2 };
const POINTER_MEMORY_MS = 4000;
const EASE_MS = 80;

type Props = { walk: RefObject<{ direction: number }>; attention: Attention };

export function PenguinEyes({ walk, attention }: Props) {
  const reduced = useReducedMotion();
  const eyeRefs = useRef<(SVGGElement | null)[]>([]);
  const irisRefs = useRef<(SVGGElement | null)[]>([]);
  const gaze = useRef(EYES.map(() => ({ x: 0, y: 0 })));
  const pointer = useRef<{ x: number; y: number; until: number } | null>(null);

  useEffect(() => {
    const look = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY, until: performance.now() + POINTER_MEMORY_MS };
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  useEffect(() => {
    // The click that opened the chat or CV was on Pip, so forget it and look at what opened.
    pointer.current = null;
  }, [attention]);

  function getTarget() {
    if (pointer.current && pointer.current.until > performance.now()) return pointer.current;
    if (attention) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    return null;
  }

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const target = getTarget();
    const ease = 1 - Math.exp(-delta / EASE_MS);
    EYES.forEach((_, index) => {
      const eye = eyeRefs.current[index];
      const iris = irisRefs.current[index];
      if (!eye || !iris) return;
      let goal = AHEAD;
      if (target) {
        const box = eye.getBoundingClientRect();
        goal = gazeOffset(target.x - box.x - box.width / 2, target.y - box.y - box.height / 2, walk.current.direction);
      }
      const current = gaze.current[index];
      current.x += (goal.x - current.x) * ease;
      current.y += (goal.y - current.y) * ease;
      iris.setAttribute("transform", `translate(${current.x.toFixed(2)} ${current.y.toFixed(2)})`);
    });
  });

  return (
    <>
      <defs>
        <radialGradient id="pip-eyeball" cy="0.55">
          <stop offset="0.55" stopColor="#ffffff" />
          <stop offset="0.85" stopColor="#f1e2e4" />
          <stop offset="1" stopColor="#cfaab4" />
        </radialGradient>
        <radialGradient id="pip-iris">
          <stop offset="0.35" stopColor="#d9a05c" />
          <stop offset="0.7" stopColor="#96592b" />
          <stop offset="0.88" stopColor="#6b3a1a" />
          <stop offset="1" stopColor="#331709" />
        </radialGradient>
        <clipPath id="pip-eye-clip">
          <circle r="6.6" />
        </clipPath>
      </defs>
      {EYES.map(({ x, y }, index) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g clipPath="url(#pip-eye-clip)">
            <g ref={(node) => { eyeRefs.current[index] = node; }}>
              <circle r="6.6" fill="url(#pip-eyeball)" />
            </g>
            <g ref={(node) => { irisRefs.current[index] = node; }}>
              <circle r="4" fill="url(#pip-iris)" />
              <circle r="2.8" fill="none" stroke="#f0c98d" strokeWidth="1.7" strokeDasharray="0.22 0.5" opacity="0.55" />
              <circle r="1.9" fill="#120705" />
              <circle cx="-1.3" cy="-1.5" r="1.1" fill="#ffffff" />
              <circle cx="1.4" cy="1.5" r="0.45" fill="#ffffff" opacity="0.8" />
            </g>
            <path d="M-8 -20H8V0Q0 -5 -8 0Z" className="penguin-lid" fill="#f3c4d2" stroke="#4a2036" strokeWidth="1.1" />
          </g>
          <circle r="7" fill="none" stroke="#b87552" strokeWidth="1.4" />
        </g>
      ))}
      <path d="M32.4 24.4q0.85-0.7 1.7 0" fill="none" stroke="#b87552" strokeWidth="1.4" />
    </>
  );
}
