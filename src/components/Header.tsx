"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { navLinks, profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header data-inspect="Header" className="fixed inset-x-0 top-3 z-50 px-3">
      <div className={`mx-auto flex h-15 max-w-[71rem] items-center justify-between rounded-full border pl-6 pr-2 transition-colors duration-300 ${scrolled || open ? "border-card-line bg-card/85 shadow-lg shadow-accent/5 backdrop-blur-md" : "border-transparent"}`}>
        <a href="#home" className="font-display text-xl font-bold">{profile.name}</a>
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="relative py-2 text-soft transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-fg hover:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn btn-solid hidden md:inline-flex">Let&apos;s talk</a>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mx-auto mt-2 overflow-hidden rounded-3xl border border-card-line bg-card shadow-lg md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-col px-6 py-4">
              {[...navLinks, { label: "Let's talk", href: "#contact" }].map(({ label, href }) => (
                <a key={href} href={href} className="py-3 text-lg" onClick={() => setOpen(false)}>{label}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
