"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { profile } from "@/data/portfolio";
import { TechOrbit } from "./TechOrbit";

export function Portrait() {
  const reduced = useReducedMotion();
  const pointer = useMotionValue(0);
  const shift = useSpring(useTransform(pointer, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointer.set((event.clientX - box.left) / box.width - 0.5);
  }

  return (
    <div data-inspect="Portrait" className="@container-size relative h-full" onPointerMove={handleMove} onPointerLeave={() => pointer.set(0)}>
      <motion.div
        data-animate
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-[10%] origin-bottom rounded-b-xl rounded-t-full bg-arch"
        variants={{ hidden: { scaleY: 0.3, opacity: 0 }, show: { scaleY: 1, opacity: 1, transition: { type: "spring", stiffness: 90, damping: 14 } } }}
      />
      <motion.div className="absolute inset-x-[4%] bottom-0 top-[4%] z-10" style={{ x: shift }}>
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 1024px) 400px, 80vw"
          className="object-contain object-bottom"
        />
      </motion.div>
      <TechOrbit shift={shift} />
    </div>
  );
}
