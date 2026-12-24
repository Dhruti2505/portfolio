import { experience } from "@/data/portfolio";
import { Reveal, TimelineLine } from "./Motion";

export function Experience() {
  return (
    <section id="experience" data-inspect="Experience" className="relative overflow-hidden py-20 lg:py-28">
      <div className="glow -right-60 top-20 size-[36rem] animate-drift" aria-hidden />
      <div className="wrap relative grid gap-10 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Where I&apos;ve worked</h2>
        </Reveal>
                <div data-inspect="Timeline" className="relative pl-8">
          <TimelineLine />
          <ol className="space-y-12">
            {experience.map(({ company, role, period, points }) => (
              <li key={company} className="relative">
                <span aria-hidden className="absolute -left-8 top-2 size-[15px] rounded-full border-[3px] border-page bg-accent" />
                <Reveal>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-2xl font-bold">{company}</h3>
                    <p className="text-muted">{period}</p>
                  </div>
                  <p className="mt-1 text-accent">{role}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-accent">
                    {points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
