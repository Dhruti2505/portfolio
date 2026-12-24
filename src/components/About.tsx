import { Award, GraduationCap } from "lucide-react";
import { about, award, education, profile } from "@/data/portfolio";
import { Reveal } from "./Motion";

export function About() {
  return (
    <section id="about" data-inspect="About" className="wrap py-20 lg:py-28">
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="flex flex-col items-start rounded-3xl border border-card-line bg-card p-7 sm:p-10 lg:col-span-2 lg:row-span-2">
          <h2 className="text-4xl font-bold sm:text-5xl">About me</h2>
          {about.map((text) => <p key={text} className="mt-6 text-lg leading-relaxed text-soft">{text}</p>)}
          <a href={profile.cv} download className="btn btn-outline mt-8 lg:mt-auto">Download my CV</a>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl bg-arch p-7 text-on-solid">
          <Award size={34} strokeWidth={1.6} aria-hidden />
          <h3 className="mt-6 text-2xl font-bold">{award.title}</h3>
          <p className="mt-2">{award.detail}, {award.dates}</p>
        </Reveal>
        <Reveal delay={0.2} className="rounded-3xl bg-band p-7">
          <GraduationCap size={34} strokeWidth={1.6} aria-hidden />
          <h3 className="mt-6 text-2xl font-bold">{education.degree}</h3>
          <p className="mt-2 text-soft">{education.school}</p>
          <p className="mt-2 text-soft">{education.period}, {education.detail}</p>
        </Reveal>
      </div>
    </section>
  );
}
