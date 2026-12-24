"use client";

import { useSyncExternalStore } from "react";

const HIDDEN_KEY = "penguin-hidden";
const CHANGE_EVENT = "penguin-change";

// Kept in memory too, so hiding still works when storage is blocked.
let hidden: boolean | null = null;

function isVisible() {
  if (hidden === null) {
    try {
      hidden = localStorage.getItem(HIDDEN_KEY) === "1";
    } catch {
      hidden = false;
    }
  }
  return !hidden;
}

export function setPenguinVisible(visible: boolean) {
  hidden = !visible;
  try {
    localStorage.setItem(HIDDEN_KEY, visible ? "0" : "1");
  } catch {
    // The in-memory value above still applies until reload.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export function usePenguinVisible() {
  return useSyncExternalStore(subscribe, isVisible, () => false);
}
