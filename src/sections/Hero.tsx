"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin } from "lucide-react";
import { HeroScene } from "@/components/three/HeroScene";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { ease } from "@/lib/motion";

function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const social = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.leetcode, label: "LeetCode", Icon: Code2 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease },
  });
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div className="absolute inset-y-0 right-0 w-full opacity-60 sm:opacity-80 lg:w-[62%] lg:opacity-100">
        <HeroScene />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent lg:via-bg/30" aria-hidden />

      <div className="wrap relative z-10">
        <motion.a
          {...fade(0.15)}
          href="#contact"
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs text-muted transition-colors hair hover:text-fg"
        >
          <span className="relative h-2 w-2 rounded-full bg-accent ping" aria-hidden />
          Open to internship opportunities
        </motion.a>

        <h1 aria-label={`${profile.name}. ${profile.headline.join(" ")}`}>
          <span aria-hidden className="block">
            <Line delay={0.2} className="display text-[clamp(3.4rem,13.5vw,10.5rem)] leading-[0.9] tracking-tightest">
              ANANYA
            </Line>
            <Line delay={0.3} className="display text-[clamp(3.4rem,13.5vw,10.5rem)] leading-[0.9] tracking-tightest">
              <span className="italic text-accent">RAJPUT</span>
            </Line>
          </span>
        </h1>

        <motion.p {...fade(0.7)} className="display mt-8 max-w-xl text-2xl leading-snug sm:text-3xl">
          {profile.headline[0]}
          <br />
          <span className="text-muted">{profile.headline[1]}</span>
        </motion.p>

        <motion.p {...fade(0.85)} className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          {profile.intro}
        </motion.p>

        <motion.div {...fade(1)} className="mt-9 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowDown size={15} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={15} /> Download resume
            </a>
          </Magnetic>
        </motion.div>

        <motion.ul {...fade(1.1)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {social.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
                <Icon size={15} /> {label}
                <ArrowUpRight size={13} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </motion.ul>
      </div>

      <p className="eyebrow absolute bottom-6 right-5 hidden sm:block sm:right-8">
        Interactive · move your cursor
      </p>
    </section>
  );
}
