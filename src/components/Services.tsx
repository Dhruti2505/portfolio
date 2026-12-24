import { ArrowRight, LayoutDashboard, MonitorSmartphone, Server } from "lucide-react";
import { services } from "@/data/portfolio";
import { Reveal } from "./Motion";

const icons = { frontend: MonitorSmartphone, dashboard: LayoutDashboard, backend: Server };

export function Services() {
  return (
    <section id="services" data-inspect="Services" className="wrap py-20 lg:py-28">
      <Reveal className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl">What I can do for you</h2>
        <div className="flex max-w-sm flex-col items-start gap-4 md:items-end md:text-right">
          <p className="text-muted">
            Large SaaS products delivered end to end, including platforms for the Australian market.
          </p>
          <a href="#contact" className="btn btn-solid">Work with me</a>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-7 md:grid-cols-3">
        {services.map(({ icon, title, text, href, link }, i) => {
          const Icon = icons[icon];
          return (
            <Reveal key={title} delay={i * 0.1} className="h-full">
              <article data-inspect="ServiceCard" className="group flex h-full flex-col rounded-3xl border border-card-line bg-card p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:bg-card-hover">
                <div className="relative w-fit">
                  <span
                    aria-hidden
                    className="absolute -bottom-2 -right-3 size-9 bg-[radial-gradient(#d98aa8_1px,transparent_1px)] bg-size-[5px_5px] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
                  />
                  <span className="relative grid size-16 place-items-center rounded-2xl bg-solid text-on-solid">
                    <Icon size={30} strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{title}</h3>
                <p className="mb-6 mt-3 leading-relaxed text-muted">{text}</p>
                <a href={href} className="mt-auto inline-flex w-fit items-center gap-2 py-1 font-bold">
                  {link}
                  <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1.5" />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
