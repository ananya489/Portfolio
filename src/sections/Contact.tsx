"use client";
import { ArrowUpRight, Github, Linkedin, Loader2, Mail } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

type State = "idle" | "loading" | "success" | "error" | "unconfigured";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? ""),
    };
    const errs: Record<string, string> = {};
    if (v.name.length < 2) errs.name = "Please enter your name.";
    if (!emailRe.test(v.email)) errs.email = "Please enter a valid email address.";
    if (v.message.length < 10) errs.message = "Please write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState("idle");
      return;
    }

    setState("loading");
    setMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("success");
        form.reset();
      } else if (res.status === 503) {
        setState("unconfigured");
      } else {
        setState("error");
        setMsg(data?.error ?? "Something went wrong. Please try again or email me directly.");
      }
    } catch {
      setState("error");
      setMsg("Network error. Please try again or email me directly.");
    }
  }

  const field =
    "w-full rounded-xl border bg-bg/60 px-4 py-3 text-sm text-fg outline-none transition-colors hair placeholder:text-muted/70 focus:border-accent";

  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHeading index="06" label="Contact">
          Let’s build something <em className="text-accent">worth reading the source of.</em>
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              I’m looking for internship opportunities in AI/ML, Generative AI and full-stack engineering. The fastest way to reach me is email.
            </p>
            <a href={`mailto:${profile.email}`} className="display group mt-8 inline-flex flex-wrap items-center gap-3 break-all text-2xl underline decoration-accent/50 decoration-1 underline-offset-8 transition-colors hover:text-accent sm:text-3xl">
              {profile.email}
              <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <ul className="mt-10 flex flex-wrap gap-3">
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost"><Linkedin size={15} /> LinkedIn</a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><Github size={15} /> GitHub</a></li>
              <li><a href={`mailto:${profile.email}`} className="btn btn-ghost"><Mail size={15} /> Email</a></li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-describedby="form-status">
              <div>
                <label htmlFor="c-name" className="eyebrow mb-2 block">Name</label>
                <input id="c-name" name="name" autoComplete="name" className={field} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                {errors.name && <p id="e-name" className="mt-1.5 text-xs text-warn">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-email" className="eyebrow mb-2 block">Email</label>
                <input id="c-email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                {errors.email && <p id="e-email" className="mt-1.5 text-xs text-warn">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="c-msg" className="eyebrow mb-2 block">Message</label>
                <textarea id="c-msg" name="message" rows={5} className={`${field} resize-y`} placeholder="How can I help?" aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-msg" : undefined} />
                {errors.message && <p id="e-msg" className="mt-1.5 text-xs text-warn">{errors.message}</p>}
              </div>
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <button type="submit" disabled={state === "loading"} className="btn btn-primary w-full disabled:opacity-60">
                {state === "loading" ? <><Loader2 size={15} className="animate-spin" /> Sending…</> : "Send message"}
              </button>

              <div id="form-status" role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
                {state === "success" && <p className="text-accent">Message sent. Thank you, I’ll reply by email.</p>}
                {state === "error" && <p className="text-warn">{msg}</p>}
                {state === "unconfigured" && (
                  <p className="text-warn">
                    The contact form isn’t connected to an email service yet, so your message was <strong>not</strong> sent.{" "}
                    <a className="underline" href={`mailto:${profile.email}`}>Email me directly</a> instead.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
