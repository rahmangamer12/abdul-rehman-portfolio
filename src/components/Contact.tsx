"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";
import { Arrow, GitHubIcon, LinkedInIcon, Reveal } from "./ui";

const topics = ["AI agent / automation", "SaaS / web app", "E-commerce store", "WordPress site", "Something else"];
const regions = ["Qatar / Gulf", "Pakistan", "Worldwide"];

export const waLink = (text?: string) =>
  `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function Chips({ items, value, onPick }: { items: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={value === t}
          onClick={() => onPick(t)}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            value === t ? "border-accent bg-accent text-accent-ink" : "border-line text-muted hover:border-line-2 hover:text-ink"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function Contact({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  const [topic, setTopic] = useState(topics[0]);
  const [region, setRegion] = useState(regions[0]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [note, setNote] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get("name") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      message: String(f.get("message") || "").trim(),
      company: String(f.get("company") || ""),
      topic,
      region,
    };
    const text = `Hi Abdul, I'm ${data.name}.\nI need: ${topic} (${region}).\n\n${data.message}`;
    setState("sending");
    setNote("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Could not send");
      setState("done");
      setNote("Got it. Opening WhatsApp so we can talk there…");
      setTimeout(() => {
        window.location.href = waLink(text);
      }, 700);
    } catch (err) {
      setState("error");
      setNote(`${err instanceof Error ? err.message : "Could not send"} You can still message me on WhatsApp.`);
    }
  };

  const input =
    "w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-[15px] text-ink placeholder:text-faint outline-none transition focus:border-accent";

  return (
    <section className="border-t border-line py-24 sm:py-32" aria-labelledby="contact-title" id="contact">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Heading id="contact-title" className="text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            Have an idea? <span className="block">Let&apos;s build it.</span>
          </Heading>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Tell me what you need: an AI agent, a SaaS app, a store or a website. I reply on WhatsApp, usually the same day.
          </p>
          <div className="mt-10 space-y-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-line-2">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <WhatsAppIcon />
              </span>
              <span>
                <span className="block text-sm text-muted">WhatsApp</span>
                <span className="font-medium">{profile.whatsappLabel}</span>
              </span>
              <Arrow className="ml-auto text-faint group-hover:text-accent" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-line-2">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <LinkedInIcon />
              </span>
              <span>
                <span className="block text-sm text-muted">LinkedIn</span>
                <span className="font-medium">in/abdulrehman-undercraft</span>
              </span>
              <Arrow className="ml-auto text-faint group-hover:text-accent" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition hover:border-line-2">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <GitHubIcon />
              </span>
              <span>
                <span className="block text-sm text-muted">GitHub</span>
                <span className="font-medium">rahmangamer12</span>
              </span>
              <Arrow className="ml-auto text-faint group-hover:text-accent" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="card relative p-6 sm:p-8" aria-describedby="form-note">
            <fieldset>
              <legend className="mb-3 text-sm font-medium">What do you need?</legend>
              <Chips items={topics} value={topic} onPick={setTopic} />
            </fieldset>
            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-medium">Where is your business?</legend>
              <Chips items={regions} value={region} onPick={setRegion} />
            </fieldset>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Your name</span>
                <input name="name" required maxLength={120} autoComplete="name" className={input} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">WhatsApp number</span>
                <input name="phone" type="tel" required minLength={7} maxLength={40} autoComplete="tel" inputMode="tel" className={input} placeholder="+974 5555 1234" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium">Project details</span>
              <textarea name="message" required maxLength={3000} rows={5} className={`${input} resize-y`} placeholder="What are you building, and by when?" />
            </label>
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
              <label>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button type="submit" disabled={state === "sending"} className="btn btn-primary mt-6 w-full justify-center disabled:opacity-60">
              <WhatsAppIcon />
              {state === "sending" ? "Sending…" : "Send on WhatsApp"}
            </button>
            <p id="form-note" className="mt-4 text-center text-[13px] text-faint" role="status">
              {note || "Your message is saved and reaches me on WhatsApp."}
              {state === "error" && (
                <>
                  {" "}
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                    Open WhatsApp
                  </a>
                </>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="no-print relative overflow-hidden border-t border-line pt-14 pb-8">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-semibold tracking-tight">Let&apos;s build something real.</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-muted underline-offset-4 hover:text-accent hover:underline">
              WhatsApp {profile.whatsappLabel}
            </a>
          </div>
          <nav aria-label="Social" className="flex flex-wrap items-center gap-2">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-ink">
              <GitHubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-ink">
              <LinkedInIcon />
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-ink">
              <WhatsAppIcon />
            </a>
            <a href={profile.undercraft} target="_blank" rel="noopener noreferrer" className="ml-1 rounded-full border border-line px-4 py-2.5 text-sm text-muted transition hover:border-accent hover:text-ink">
              Undercraft Studio
            </a>
          </nav>
        </div>
        <p aria-hidden className="outline-text mt-12 text-center text-[clamp(3.5rem,15vw,13rem)] leading-[0.8] font-semibold tracking-[-0.05em] select-none">
          Abdul Rehman
        </p>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-sm text-faint sm:flex-row">
          <p>© 2026 Abdul Rehman · Karachi, Pakistan</p>
          <p>Built with Next.js, Tailwind CSS and Motion</p>
        </div>
      </div>
    </footer>
  );
}
