"use client";

import { Mail, MapPin, Send } from "lucide-react";
import type { FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { LinkedInIcon } from "./icons";
import { Reveal } from "./Motion";

const field =
  "mt-2 w-full rounded-2xl border border-control bg-card px-4 py-3 text-base placeholder:text-muted transition-colors focus:border-accent";

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio message from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" data-inspect="Contact" className="wrap pb-24 pt-10">
      <div className="grid gap-12 rounded-[2rem] bg-band p-6 sm:p-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-5xl font-bold sm:text-6xl">Let&apos;s talk</h2>
          <p className="mt-4 max-w-sm text-lg text-soft">Have a product to build or a role to fill? Send me a message.</p>
          <ul className="mt-8 space-y-2">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center gap-3 break-all underline-offset-4 hover:underline">
                <Mail size={20} aria-hidden /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline">
                <LinkedInIcon /> LinkedIn
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3"><MapPin size={20} aria-hidden /> {profile.location}</li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form data-inspect="ContactForm" onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <label>
              Name
              <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
            </label>
            <label>
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className={field} />
            </label>
            <label className="sm:col-span-2">
              Message
              <textarea name="message" required maxLength={1500} rows={5} placeholder="Tell me about your project" className={field} />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-strong">Write email <Send size={17} aria-hidden /></button>
              <p className="text-sm text-soft">Opens your email app with the message ready to send.</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
