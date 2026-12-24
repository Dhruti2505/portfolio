"use client";

import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import { toggleTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const label = useTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode";

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    void toggleTheme(left + width / 2, top + height / 2);
  }

  // CSS picks the icon, so it is right before React loads.
  return (
    <button
      type="button"
      data-inspect="ThemeToggle"
      aria-label={label}
      title={label}
      onClick={handleClick}
      className="grid size-11 place-items-center rounded-lg transition-colors hover:text-accent"
    >
      <Sun size={21} aria-hidden className="hidden dark:block" />
      <Moon size={21} aria-hidden className="dark:hidden" />
    </button>
  );
}
