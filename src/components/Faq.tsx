import { Plus } from "lucide-react";
import { faqs } from "@/data/portfolio";
import { Reveal } from "./Motion";

export function Faq() {
  return (
    <section id="faq" data-inspect="Faq" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
      <Reveal>
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Questions people ask</h2>
        <p className="mt-4 max-w-sm text-lg text-muted">Something else on your mind? Send me a message below.</p>
      </Reveal>
      <Reveal delay={0.1} className="space-y-3">
        {faqs.map(({ question, answer }, i) => (
          <details key={question} name="faq" open={i === 0} className="faq-item group rounded-2xl border border-card-line bg-card open:bg-band">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {question}
              <Plus aria-hidden className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="px-6 pb-6 leading-relaxed text-soft">{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
