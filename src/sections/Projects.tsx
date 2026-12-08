"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProjectVisual } from "@/components/visuals";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { filters, projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";

const bento: Record<string, string> = {
  evalguard: "md:col-span-7 md:row-span-2",
  faithfulmed: "md:col-span-5",
  "bhoomi-setu": "md:col-span-5",
  "rag-chatbot": "md:col-span-6",
  euron: "md:col-span-6",
  kestrel: "md:col-span-6",
  "fastapi-practice": "md:col-span-6",
};

function Card({ p, index, big }: { p: Project; index: number; big: boolean }) {
  const compact = p.tier === "compact";
  return (
    <div className={cn("card group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-accent/40", big && "md:min-h-[560px]")} data-cursor>
      <Link href={`/projects/${p.slug}`} className="absolute inset-0 z-10" aria-label={`${p.title}: view project details`} />
      <div className={cn("relative overflow-hidden border-b bg-bg/40 hair", big ? "aspect-[16/10] md:aspect-auto md:flex-1" : compact ? "h-36" : "aspect-[16/9]")}>
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
          <ProjectVisual name={p.visual} />
        </div>
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-bg/70 px-2.5 py-1 backdrop-blur">
          {String(index + 1).padStart(2, "0")} · {p.categories[0]}
        </span>
        {p.contribution.kind === "team" && (
          <span className="eyebrow absolute right-4 top-4 rounded-full border border-warn/40 bg-bg/70 px-2.5 py-1 text-warn backdrop-blur">
            Team project
          </span>
        )}
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="display text-2xl sm:text-3xl">{p.title}</h3>
            <p className="mt-1 text-sm text-fg/80">{p.headline}</p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 hair group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <p className={cn("text-sm leading-relaxed text-muted", compact && "line-clamp-3")}>{p.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.stack.slice(0, big ? 7 : 5).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="relative z-20 inline-flex w-fit items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          <Github size={13} /> Source on GitHub
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduce = useReducedMotion();
  const list = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  const isBento = filter === "All";

  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHeading index="02" label="Selected work">
          Evaluation, retrieval and <em className="text-accent">real workflows.</em>
        </SectionHeading>

        <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors hair",
                filter === f ? "border-accent bg-accent text-accent-ink" : "text-muted hover:text-fg"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout={!reduce} className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className={cn(isBento ? bento[p.slug] : "md:col-span-6")}
              >
                <Card p={p} index={projects.indexOf(p)} big={isBento && p.slug === "evalguard"} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 font-mono text-xs text-muted" aria-live="polite">
          {list.length} of {projects.length} projects
        </p>
      </div>
    </section>
  );
}
