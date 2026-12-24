"use client";

import { ArrowRight, Send, X } from "lucide-react";
import { useEffect, useRef, type FormEvent } from "react";
import { pip } from "@/data/portfolio";
import { answerQuestion, type Answer } from "@/lib/pip";

export type ChatEntry = { question: string; answer: Answer };

type Props = {
  entries: ChatEntry[];
  left: number;
  onAsk: (entry: ChatEntry) => void;
  onOpenCv: () => void;
  onClose: () => void;
  onHide: () => void;
};

const action = "mt-1 inline-flex min-h-10 items-center gap-1.5 font-bold text-accent underline-offset-4 hover:underline";
const bubble = "w-fit max-w-[90%] rounded-2xl px-4 py-2.5";

export function PipChat({ entries, left, onAsk, onOpenCv, onClose, onHide }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const latestRef = useRef<HTMLDivElement>(null);
  const asked = new Set(entries.map(({ question }) => question));
  const suggestions = pip.questions.filter((question) => !asked.has(question));

  useEffect(() => {
    // Focusing the input on a touch screen would open the keyboard over the chat.
    const target = window.matchMedia("(pointer: fine)").matches ? inputRef.current : panelRef.current;
    target?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (logRef.current && latestRef.current) logRef.current.scrollTop = latestRef.current.offsetTop - 16;
  }, [entries.length]);

  function ask(question: string) {
    onAsk({ question, answer: answerQuestion(question) });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = inputRef.current?.value.trim();
    if (!question) return;
    ask(question);
    event.currentTarget.reset();
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Ask Pip about Dhruti"
      tabIndex={-1}
      data-inspect="PipChat"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="fixed bottom-20 z-[70] flex max-h-[min(32rem,calc(100dvh-11rem))] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-card-line bg-card shadow-xl outline-none sm:bottom-24"
      style={{ left: `max(1rem, min(${left}px, calc(100vw - 24rem)))` }}
    >
      <div className="flex items-center gap-2 border-b border-card-line py-2 pl-5 pr-2">
        <p className="mr-auto font-display text-lg font-bold">Ask Pip</p>
        <button type="button" onClick={onHide} className="min-h-11 px-2 text-sm font-bold text-accent">Hide Pip</button>
        <button type="button" aria-label="Close chat" onClick={onClose} className="grid size-11 place-items-center rounded-full hover:bg-card-hover">
          <X size={20} aria-hidden />
        </button>
      </div>

      <div ref={logRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
        <div role="log" className="space-y-4">
          <p className={`${bubble} bg-strip`}>{pip.greeting}</p>
          {entries.map(({ question, answer }, index) => (
            <div key={index} ref={index === entries.length - 1 ? latestRef : undefined} className="space-y-2">
              <p className={`${bubble} ml-auto break-words bg-solid text-on-solid`}>{question}</p>
              <PipAnswer answer={answer} onLeave={onClose} onOpenCv={onOpenCv} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => {
                ask(question);
                panelRef.current?.focus({ preventScroll: true });
              }}
              className="min-h-10 rounded-full border border-control px-3.5 text-left text-sm font-semibold hover:border-accent hover:bg-card-hover"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-card-line p-3">
        <input
          ref={inputRef}
          aria-label="Your question"
          maxLength={200}
          autoComplete="off"
          enterKeyHint="send"
          placeholder="Ask about Dhruti"
          className="min-h-11 min-w-0 flex-1 rounded-full border border-control bg-card px-4 text-base placeholder:text-muted focus:border-accent"
        />
        <button type="submit" aria-label="Ask" className="grid size-11 shrink-0 place-items-center rounded-full bg-solid text-on-solid hover:bg-solid-hover">
          <Send size={18} aria-hidden />
        </button>
      </form>
    </div>
  );
}

type AnswerProps = { answer: Answer; onLeave: () => void; onOpenCv: () => void };

function PipAnswer({ answer: { topic, text, items, link }, onLeave, onOpenCv }: AnswerProps) {
  const external = link?.href.startsWith("http");
  return (
    <div className={`${bubble} bg-strip`}>
      <p className="whitespace-pre-line break-words">{text}</p>
      {items && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {topic === "cv" && (
        <button type="button" onClick={onOpenCv} className={action}>Open CV <ArrowRight size={16} aria-hidden /></button>
      )}
      {link && (
        <a
          href={link.href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          onClick={link.href.startsWith("#") ? onLeave : undefined}
          className={action}
        >
          {link.label} <ArrowRight size={16} aria-hidden />
        </a>
      )}
    </div>
  );
}
