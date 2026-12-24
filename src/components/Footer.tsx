"use client";

import { Mail } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { setPenguinVisible, usePenguinVisible } from "@/lib/penguin";
import { LinkedInIcon } from "./icons";

export function Footer() {
  const penguinVisible = usePenguinVisible();
  const iconLink = "grid size-11 place-items-center rounded-full border border-control transition-colors hover:bg-solid hover:text-on-solid";

  return (
    <footer data-inspect="Footer" className="overflow-hidden bg-band pb-24 pt-14">
      <div className="wrap flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="py-2 underline-offset-4 hover:underline">{label}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}><LinkedInIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}><Mail size={20} aria-hidden /></a>
          </div>
        </div>
        <p aria-hidden className="whitespace-nowrap font-display text-[min(15.6vw,12.4rem)] font-extrabold leading-none tracking-tight text-arch">
          {profile.name}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-soft">
          <p>{profile.name}, {profile.role}, {profile.location}</p>
          <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => setPenguinVisible(!penguinVisible)}>
            {penguinVisible ? "Hide the penguin" : "Bring back the penguin"}
          </button>
        </div>
      </div>
    </footer>
  );
}
