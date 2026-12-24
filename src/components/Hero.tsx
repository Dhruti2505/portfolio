"use client";

import { ArrowUpRight, Download, Mail } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { builds, profile, stats } from "@/data/portfolio";
import { useIntroDone } from "@/lib/intro";
import { LinkedInIcon } from "./icons";
import { CountUp, easeOut } from "./Motion";
import { Portrait } from "./Portrait";
import { RotatingWord } from "./RotatingWord";

const stagger: Variants = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

// Same order as stats: the cards sit around the arch on wide screens.
const statSpots = ["lg:left-0 lg:top-[17%]", "lg:right-0 lg:top-[5%]", "lg:-left-2 lg:bottom-[4%]", "lg:-right-2 lg:bottom-[9%]"];
const iconLink = "grid size-11 place-items-center rounded-full border border-control transition-colors hover:bg-solid hover:text-on-solid";

export function Hero() {
  const introDone = useIntroDone();

  return (
    <section id="home" data-inspect="Hero" className="relative overflow-hidden pb-16 pt-28 lg:pt-32">
      <div className="glow -left-72 -top-72 size-[44rem] animate-drift" aria-hidden />
      <motion.div
        className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_29rem] xl:grid-cols-[1fr_34rem] lg:gap-8"
        variants={stagger}
        initial="hidden"
        animate={introDone ? "show" : "hidden"}
      >
        <div>
          <motion.h1 data-animate variants={rise} className="font-bold leading-[1.15]">
            <span className="block text-[1.6rem] font-medium sm:text-4xl">Hi! I&apos;m {profile.firstName}, and I build</span>
            <span className="mt-3 block text-[2.6rem] sm:text-6xl lg:text-5xl xl:text-6xl"><RotatingWord words={builds} /></span>
          </motion.h1>
          <motion.p data-animate variants={rise} className="mt-7 text-xl font-bold">{profile.role}</motion.p>
          <motion.p data-animate variants={rise} className="mt-2 max-w-md text-lg leading-relaxed text-soft">{profile.tagline}</motion.p>
          <motion.div data-animate variants={rise} className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-solid">Let&apos;s talk <ArrowUpRight size={18} aria-hidden /></a>
            <a href={profile.cv} download className="btn btn-outline">Download CV <Download size={18} aria-hidden /></a>
          </motion.div>
          <motion.div data-animate variants={rise} className="mt-8 flex gap-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}><LinkedInIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}><Mail size={20} aria-hidden /></a>
          </motion.div>
        </div>

        <div className="relative lg:h-[31rem] xl:h-[37rem]">
          <motion.div data-animate variants={rise} className="mx-auto h-[25rem] w-[17.5rem] sm:h-[33rem] sm:w-[23rem] lg:h-full lg:w-[21rem] xl:w-[25rem]">
            <Portrait />
          </motion.div>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:mt-0 lg:block">
            {stats.map(({ label, ...stat }, i) => (
              <motion.div
                key={label}
                data-animate
                variants={rise}
                className={`flex flex-col-reverse justify-end rounded-2xl border border-card-line bg-card px-5 py-3.5 shadow-[0_10px_30px_-12px_rgb(120_30_70/0.35)] lg:absolute lg:z-20 lg:max-w-[10.5rem] ${statSpots[i]}`}
              >
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-display text-3xl font-bold tabular-nums"><CountUp {...stat} /></dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
