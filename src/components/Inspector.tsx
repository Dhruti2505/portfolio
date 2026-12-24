"use client";

import { CodeXml, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { inspectInfo } from "@/data/inspect";

const LABEL_HEIGHT = 60;
const EDGE = 8;

export function Inspector() {
  const [on, setOn] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 200));
  const label = on ? "Stop inspecting" : "Inspect this page";

  return (
    <div className="hidden lg:pointer-fine:block">
      {on && <InspectOverlay onClose={() => setOn(false)} />}
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => setOn(!on)}
        className={`btn fixed bottom-6 right-6 z-[90] border px-3.5 ${on ? "border-accent bg-accent text-on-accent" : "border-control bg-page/90 hover:border-accent"}`}
      >
        {on ? <X size={18} aria-hidden /> : <CodeXml size={18} aria-hidden />}
        {!compact && label}
      </button>
    </div>
  );
}

function InspectOverlay({ onClose }: { onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    let hovered: Element | null = null;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const handlePointer = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
    };
    const handleFocus = (event: FocusEvent) => {
      pointer = null;
      hovered = event.target as Element;
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    // Reads the box every frame because scrolling and card animations move it without pointer events.
    const track = () => {
      if (pointer) hovered = document.elementFromPoint(pointer.x, pointer.y);
      const target = hovered?.closest<HTMLElement>("[data-inspect]");
      setName(target?.dataset.inspect ?? null);
      if (target && boxRef.current && labelRef.current && sizeRef.current) {
        const { left, top, width, height } = target.getBoundingClientRect();
        Object.assign(boxRef.current.style, {
          transform: `translate(${left}px, ${top}px)`,
          width: `${width}px`,
          height: `${height}px`,
        });
        const labelTop = top >= LABEL_HEIGHT + EDGE ? top - LABEL_HEIGHT - EDGE : Math.max(top, 0) + EDGE;
        const maxLeft = window.innerWidth - labelRef.current.offsetWidth - EDGE * 3;
        labelRef.current.style.transform = `translate(${Math.min(Math.max(left, EDGE), maxLeft)}px, ${labelTop}px)`;
        sizeRef.current.textContent = `${Math.round(width)} × ${Math.round(height)}`;
      }
      frame = requestAnimationFrame(track);
    };

    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("focusin", handleFocus);
    window.addEventListener("keydown", handleKey);
    frame = requestAnimationFrame(track);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("focusin", handleFocus);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const visibility = name ? "" : "invisible";
  return (
    <div className="pointer-events-none">
      <div ref={boxRef} className={`fixed left-0 top-0 z-[80] border-2 border-dashed border-accent bg-accent/10 ${visibility}`} />
      <div ref={labelRef} className={`fixed left-0 top-0 z-[81] h-15 whitespace-nowrap rounded-lg bg-accent px-3 py-2 text-sm text-on-accent ${visibility}`}>
        <p className="font-mono font-bold">
          {`<${name} />`} <span ref={sizeRef} className="ml-2 font-normal" />
        </p>
        <p>{name && inspectInfo[name]}</p>
      </div>
    </div>
  );
}
