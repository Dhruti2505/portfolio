"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { categories, projects, type Category, type Project } from "@/data/portfolio";
import { easeOut, Reveal } from "./Motion";
import { ProjectCover } from "./ProjectCover";

// Column spans out of 6, so each row of the full list mixes card sizes.
const mosaic = [
  "lg:col-span-4", "lg:col-span-2",
  "lg:col-span-3", "lg:col-span-3",
  "lg:col-span-2", "lg:col-span-4",
  "lg:col-span-2", "lg:col-span-2", "lg:col-span-2",
];

export function Projects() {
  const [active, setActive] = useState<Category>("All");
  const visible = projects.filter((project) => active === "All" || project.categories.includes(active));

  return (
    <section id="projects" data-inspect="Projects" className="relative overflow-hidden py-20 lg:py-28">
      <div className="glow -left-60 top-0 size-[40rem] animate-drift" aria-hidden />
      <div className="wrap relative">
        <Reveal>
          <h2 className="text-4xl font-bold sm:text-5xl">Things I&apos;ve built</h2>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Nine products I&apos;ve built. Covers are illustrations, and titles with an arrow link to the live site.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
                className={`relative min-h-11 rounded-full border px-5 font-bold transition-colors ${
                  active === category ? "border-solid text-on-solid" : "border-control hover:border-accent"
                }`}
              >
                {active === category && (
                  <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-solid" transition={{ duration: 0.35, ease: easeOut }} />
                )}
                <span className="relative">{category}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} span={active === "All" ? mosaic[i] : "lg:col-span-3"} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

type ProjectCardProps = { project: Project; span: string; ref?: React.Ref<HTMLElement> };

function ProjectCard({ project, span, ref }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const coverRef = useRef<HTMLDivElement>(null);
  const coverInView = useInView(coverRef, { amount: 0.7 });
  const detailsId = `${project.id}-details`;

  return (
    <motion.article
      ref={ref}
      data-animate
      data-inspect="ProjectCard"
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: easeOut }}
      className={`group overflow-hidden rounded-3xl border border-card-line bg-card transition-colors hover:border-accent/50 ${span}`}
    >
      <div ref={coverRef} data-inspect="ProjectCover" data-in-view={coverInView || undefined} className="cover relative overflow-hidden">
        {project.metric && (
          <p className="absolute left-4 top-4 z-10 rounded-full bg-card px-4 py-1.5 text-sm font-bold">{project.metric}</p>
        )}
        <div className="transition-transform duration-500 group-hover:scale-105">
          <ProjectCover id={project.id} />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 hover:text-accent">
              {project.name}
              <ArrowUpRight size={20} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className="mt-1 text-sm text-accent">{project.kind}, {project.role}</p>
        <p className="mt-3 leading-relaxed text-soft sm:min-h-[3.3rem]">{project.summary}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailsId}
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: easeOut }}
            >
              {project.highlights && (
                <ul className="list-disc space-y-2 pl-5 pt-3 text-soft marker:text-accent">
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              <p className="pt-4 text-sm text-fg">{project.tech.join(", ")}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen(!open)}
          className="mt-2 min-h-11 font-bold underline decoration-accent underline-offset-4"
        >
          {open ? "See less" : "See more"}
          <span className="sr-only"> about {project.name}</span>
        </button>
      </div>
    </motion.article>
  );
}
