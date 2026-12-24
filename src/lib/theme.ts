"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "./themeScript";

export type Theme = "dark" | "light";

const CHANGE_EVENT = "theme-change";
const REVEAL_MS = 550;

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked; the choice then lasts until reload.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Reveals the new theme in a circle growing from the given point.
export async function toggleTheme(x: number, y: number) {
  const root = document.documentElement;
  const next: Theme = getTheme() === "dark" ? "light" : "dark";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    applyTheme(next);
    return;
  }

  root.dataset.themeSwitching = "";
  const transition = document.startViewTransition(() => applyTheme(next));
  try {
    await transition.ready;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: REVEAL_MS, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
    await transition.finished;
  } catch {
    // The browser skips the animation in hidden tabs; the theme is applied either way.
  } finally {
    delete root.dataset.themeSwitching;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export function useTheme() {
  return useSyncExternalStore<Theme>(subscribe, getTheme, () => "light");
}
