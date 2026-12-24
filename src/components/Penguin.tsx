"use client";

import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { setPenguinVisible, usePenguinVisible } from "@/lib/penguin";
import { CvScroll } from "./CvScroll";
import { PenguinEyes, type Attention } from "./PenguinEyes";
import { PipChat, type ChatEntry } from "./PipChat";

const SPEED = 38;
const MARGIN = 16;
const INSPECT_BUTTON_SPACE = 210;
const DESKTOP = 1024;
const CHAT_OFFSET = 150;
const CYCLE_MS = 11000;
const WALK_MS = 7500;

export function Penguin() {
  return usePenguinVisible() ? <WalkingPenguin /> : null;
}

function WalkingPenguin() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const walk = useRef({ x: MARGIN, direction: 1 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [chatLeft, setChatLeft] = useState<number | null>(null);
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [cvOpen, setCvOpen] = useState(false);
  const open = chatLeft !== null;
  let attention: Attention = open ? "chat" : null;
  if (cvOpen) attention = "cv";

  useAnimationFrame((time, delta) => {
    const root = rootRef.current;
    if (!root) return;
    const walking = !reduced && !open && !cvOpen && time % CYCLE_MS < WALK_MS;
    root.toggleAttribute("data-walking", walking);
    if (!walking) return;

    const reserved = window.innerWidth >= DESKTOP ? INSPECT_BUTTON_SPACE : MARGIN;
    const maxX = window.innerWidth - root.offsetWidth - reserved;
    const state = walk.current;
    state.x += (state.direction * SPEED * Math.min(delta, 50)) / 1000;
    if (state.x >= maxX) state.direction = -1;
    if (state.x <= MARGIN) state.direction = 1;
    state.x = Math.max(MARGIN, Math.min(state.x, maxX));
    root.style.transform = `translateX(${state.x}px)`;
    root.style.setProperty("--facing", String(state.direction));
  });

  function closeChat() {
    setChatLeft(null);
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div ref={rootRef} data-inspect="Penguin" className="penguin fixed bottom-0 left-0 z-[70]" style={{ transform: `translateX(${MARGIN}px)` }}>
        <button
          ref={buttonRef}
          type="button"
          aria-label="Ask Pip the penguin about Dhruti"
          aria-expanded={open}
          onClick={() => (open ? closeChat() : setChatLeft(walk.current.x - CHAT_OFFSET))}
          className="relative block w-12 cursor-pointer rounded-xl sm:w-16"
        >
          {!open && (
            <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-card-line bg-card px-2.5 py-0.5 text-xs font-bold shadow-sm">
              Ask me
            </span>
          )}
          <span className="penguin-flip block">
            <PenguinArt>
              <PenguinEyes walk={walk} attention={attention} />
            </PenguinArt>
          </span>
        </button>
        <button
          type="button"
          aria-label="Open Dhruti's CV"
          title="Open CV"
          data-inspect="CvScroll"
          onClick={() => setCvOpen(true)}
          className="penguin-hand absolute bottom-0 grid h-14 w-9 cursor-pointer place-items-end justify-items-center rounded-lg pb-0.5 sm:h-16 sm:pb-1"
        >
          <RolledCv hidden={cvOpen} />
        </button>
      </div>
      {open && (
        <PipChat
          entries={entries}
          left={chatLeft}
          onAsk={(entry) => setEntries((previous) => [...previous, entry])}
          onOpenCv={() => setCvOpen(true)}
          onClose={closeChat}
          onHide={() => setPenguinVisible(false)}
        />
      )}
      <CvScroll open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}

function RolledCv({ hidden }: { hidden: boolean }) {
  return (
    <svg viewBox="0 0 30 40" className={`penguin-body w-[1.375rem] overflow-visible transition-opacity sm:w-7 ${hidden ? "opacity-0" : ""}`} aria-hidden>
      <g stroke="#4a2036" strokeWidth="1.5">
        <path d="M5 6h20v28H5z" fill="#fff6e6" />
        <rect x="2" y="2" width="26" height="7" rx="3.5" fill="#f3dcb8" />
        <rect x="2" y="31" width="26" height="7" rx="3.5" fill="#f3dcb8" />
        <path d="M5 24.5h20v4H5z" fill="#f59dbb" strokeWidth="1" />
      </g>
      <text x="15" y="21" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4a2036">CV</text>
    </svg>
  );
}

function PenguinArt({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 76" className="block w-full overflow-visible" aria-hidden>
      <g className="penguin-body">
        <path d="M22 70c-6 0-8 4-8 5h16c0-3-2-5-8-5zM43 70c-6 0-8 4-8 5h17c0-3-3-5-9-5z" fill="#f0a35e" />
        <path d="M32 3C17 3 13 16 13 28c0 6-5 13-5 23 0 14 10 21 24 21s24-7 24-21c0-10-5-17-5-23C51 16 47 3 32 3z" fill="#4a2036" stroke="#f8b3ca" strokeWidth="1.5" />
        <path d="M11 36c-6 6-9 14-7 21 4-2 8-8 9-14zM53 36c6 6 9 14 7 21-4-2-8-8-9-14z" fill="#35122a" />
        <path d="M34 15c-9-5-16 1-16 10 0 5 2 8 2 11-5 4-6 9-6 15 0 11 8 17 18 17s18-6 18-17c0-6-2-11-6-15 1-3 3-6 3-11 0-9-5-14-13-10z" fill="#fff5f8" />
        {children}
        <path d="M29 31.5h8.5l-4.2 5.2z" fill="#f0a35e" />
        <path d="M16 39c10 6 24 6 33 0l1 6c-10 6-25 6-35 0z" fill="#f59dbb" />
        <path d="M40 44l8-1 2 14-8 1z" fill="#f59dbb" />
      </g>
    </svg>
  );
}
