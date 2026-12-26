"use client";

import { Download, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { about, award, education, experience, profile, projects, skillGroups } from "@/data/portfolio";

export function CvScroll({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.showModal();
    // Focus starts on the page itself, so the arrow keys scroll it straight away.
    pageRef.current?.focus();
    pageRef.current?.scrollTo(0, 0);
  }, [open]);

  function rollUp() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${profile.name}'s CV`}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && rollUp()}
      className="cv-scroll"
    >
      <div className="cv-frame">
        <Roller className="cv-roller-top" />
        <div className="cv-paper mx-4 flex min-h-0 flex-1 flex-col sm:mx-6">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-8">
            <a href={profile.cv} download className="btn btn-solid">Download PDF <Download size={18} aria-hidden /></a>
            <button type="button" aria-label="Close CV" onClick={rollUp} className="grid size-11 place-items-center rounded-full hover:bg-strip">
              <X size={22} aria-hidden />
            </button>
          </div>
          <div ref={pageRef} role="region" aria-label="CV text" tabIndex={0} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-7 outline-none sm:px-10">
            <CvText />
          </div>
        </div>
        <Roller className="cv-roller-bottom" />
      </div>
    </dialog>
  );
}

function Roller({ className }: { className: string }) {
  return <div aria-hidden className={`cv-roller ${className}`} />;
}

function CvText() {
  return (
    <>
      <header className="text-center">
        <h2 className="text-4xl font-bold sm:text-5xl">{profile.name}</h2>
        <p className="mt-1 text-lg font-bold">{profile.role}</p>
        <p className="mt-2 flex flex-wrap justify-center gap-x-4 text-soft">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`} className="underline underline-offset-4">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
        </p>
      </header>

      <CvSection title="Summary">
        <p>{about[0]}</p>
      </CvSection>

      <CvSection title="Skills">
        <dl className="space-y-2">
          {skillGroups.map(({ title, items }) => (
            <div key={title} className="sm:grid sm:grid-cols-[10rem_1fr]">
              <dt className="font-bold">{title}</dt>
              <dd className="text-soft">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </CvSection>

      <CvSection title="Work experience">
        {experience.map(({ company, role, period, points }) => (
          <CvEntry key={company} title={company} detail={role} period={period} points={points} />
        ))}
      </CvSection>

      <CvSection title="Projects">
        {projects.map(({ id, name, url, kind, role, tech, highlights }) => (
          <CvEntry
            key={id}
            title={url ? <a href={url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">{name}</a> : name}
            detail={`${kind}, ${role}`}
            points={highlights}
            note={tech.join(", ")}
          />
        ))}
      </CvSection>

      <CvSection title="Achievements">
        <CvEntry title={award.title} detail={award.detail} period={award.dates} />
      </CvSection>

      <CvSection title="Education">
        <CvEntry title={education.degree} detail={`${education.school}, ${education.detail}`} period={education.period} />
      </CvSection>
    </>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="mb-4 border-b border-line pb-1 text-xl font-bold text-accent">{title}</h3>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

type EntryProps = { title: ReactNode; detail: string; period?: string; points?: string[]; note?: string };

function CvEntry({ title, detail, period, points, note }: EntryProps) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h4 className="text-lg font-bold">{title}</h4>
        {period && <p className="text-sm font-bold">{period}</p>}
      </div>
      <p className="text-soft">{detail}</p>
      {points && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
      {note && <p className="mt-2 text-sm text-soft">Built with {note}</p>}
    </div>
  );
}
