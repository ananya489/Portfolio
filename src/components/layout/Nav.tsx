"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navLinks, profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const ids = navLinks.map((l) => l.id);

export function Nav({ onHome = true }: { onHome?: boolean }) {
  const active = useActiveSection(onHome ? ids : []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : id === "home" ? "/" : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only left-4 top-3 z-[100] rounded-full bg-accent px-4 py-2 text-sm text-accent-ink focus:not-sr-only focus:absolute"
      >
        Skip to content
      </a>
      <div className="wrap pt-3">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 hair ${
            scrolled ? "bg-bg/75 backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label="Ananya Rajput, home" className="display flex items-center gap-1 pl-3 text-xl italic">
            A<span className="text-accent">.</span>R
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={href(l.id)}
                  aria-current={onHome && active === l.id ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors ${
                    onHome && active === l.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {onHome && active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-fg/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hidden h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-fg/10 hover:text-fg sm:grid">
              <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hidden h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-fg/10 hover:text-fg sm:grid">
              <Linkedin size={16} />
            </a>
            <ThemeToggle />
            <a href={profile.resume} download className="btn btn-primary ml-1 hidden !px-4 !py-2 sm:inline-flex">
              <Download size={14} /> Resume
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center rounded-full text-fg hover:bg-fg/10 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 -z-10 bg-bg/95 pt-24 backdrop-blur-xl lg:hidden"
          >
            <ul className="wrap flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b hair"
                >
                  <a
                    href={href(l.id)}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline justify-between py-4 text-3xl"
                  >
                    {l.label}
                    <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-8 flex flex-wrap gap-3">
              <a href={profile.resume} download className="btn btn-primary">
                <Download size={15} /> Resume
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Github size={15} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
