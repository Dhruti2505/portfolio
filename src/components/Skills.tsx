import { marqueeSkills, skillGroups } from "@/data/portfolio";
import { Reveal } from "./Motion";

export function Skills() {
  return (
    <section id="skills" data-inspect="Skills" className="py-20 lg:py-28">
      <div className="overflow-hidden border-y border-line bg-strip py-5" aria-hidden>
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <span key={i} className="flex items-center text-2xl font-bold text-fg/80">
              <span className="px-8">{skill}</span>
              <span className="size-2 rotate-45 bg-accent" />
            </span>
          ))}
        </div>
      </div>
      <div className="wrap mt-20 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Tools I work with</h2>
          <p className="mt-4 max-w-sm text-muted">React and TypeScript on the frontend, Node.js, Express and MongoDB on the backend, and the tools to ship it all.</p>
        </Reveal>
        <dl>
          {skillGroups.map(({ title, items }, i) => (
            <Reveal key={title} delay={i * 0.05} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[9rem_1fr]">
              <dt className="font-bold">{title}</dt>
              <dd className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full border border-line px-3 py-1 text-sm text-soft transition-colors hover:border-accent hover:text-fg">
                    {item}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
