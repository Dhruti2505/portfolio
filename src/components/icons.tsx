import type { ReactNode } from "react";

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.83v1.54h.05c.53-1 1.84-1.98 3.78-1.98C21.2 9.31 22 11.9 22 15.2V21h-4v-5.15c0-1.23-.02-2.8-1.75-2.8-1.75 0-2.02 1.32-2.02 2.7V21H9.5z" />
    </svg>
  );
}

const glyphs = {
  React: (
    <>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      {[0, 60, 120].map((angle) => (
        <ellipse key={angle} cx="12" cy="12" rx="10" ry="3.8" strokeWidth="1.3" transform={`rotate(${angle} 12 12)`} />
      ))}
    </>
  ),
  "Next.js": <path d="M7 18V6l10 12V6" strokeWidth="2.2" />,
  TypeScript: <path d="M4 7h8M8 7v11M20 8.5c-1-1.6-5-2-5 .5s5 2 5 5-4 3-5.5 1" strokeWidth="2.1" />,
  "Node.js": (
    <>
      <path d="M12 2.5l8.2 4.750v9.5L12 21.5l-8.2-4.750v-9.5z" strokeWidth="1.5" />
      <path d="M9 15.5v-7l6 7v-7" strokeWidth="1.8" />
    </>
  ),
  "Socket.IO": (
    <>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path d="M15.5 6.5L8 11.5h4zM8.5 17.5l7.5-5h-4z" fill="currentColor" stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type TechName = keyof typeof glyphs;

export function TechGlyph({ name }: { name: TechName }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden>
      {glyphs[name]}
    </svg>
  );
}
