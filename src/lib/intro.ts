"use client";

import { useSyncExternalStore } from "react";
import { SEEN_KEY } from "./introScript";

const DONE_EVENT = "intro-done";

export function finishIntro() {
  if (document.documentElement.dataset.intro !== "play") return;
  document.documentElement.dataset.intro = "done";
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage can be blocked; the intro then simply plays again next time.
  }
  window.dispatchEvent(new Event(DONE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(DONE_EVENT, onChange);
  return () => window.removeEventListener(DONE_EVENT, onChange);
}

export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset.intro !== "play", () => false);
}
