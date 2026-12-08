"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/cn";
import type { Skill } from "@/types";

export function Skills() {
  const [gid, setGid] = useState(skillGroups[0].id);
  const [picked, setPicked] = useState<Skill | null>(null);
  const group = skillGroups.find((g) => g.id === gid)!;

  const stats = useMemo(() => {
    const all = skillGroups.flatMap((g) => g.skills);
    return [
      [String(skillGroups.length), "Categories"],
      [String(all.length), "Technologies"],
      [String(all.filter((s) => s.usedIn?.length).length), "Used in my projects"],
    ];
  }, []);

  const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

  return (
    <section id="skills" className="border-y bg-surface/40 py-24 hair md:py-36">
      <div className="wrap">
        <SectionHeading index="03" label="Skills">
          A toolkit, <em className="text-accent">mapped to the work.</em>
        </SectionHeading>

        <Reveal>
          <dl className="mb-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border bg-line/10 hair">
            {stats.map(([n, l]) => (
              <div key={l} className="bg-bg p-4 sm:p-6">
                <dt className="eyebrow mb-1 !text-[10px] sm:!text-[11px]">{l}</dt>
                <dd className="display text-3xl sm:text-5xl">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-14">
          <div role="tablist" aria-label="Skill categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:px-0">
            {skillGroups.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === gid}
                onClick={() => {
                  setGid(g.id);
                  setPicked(null);
                }}
                className={cn(
                  "relative shrink-0 rounded-full border px-4 py-2.5 text-left text-sm transition-colors hair lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-4",
                  g.id === gid ? "border-accent text-fg" : "text-muted hover:text-fg"
                )}
              >
                <span className="hidden font-mono text-[11px] text-accent lg:inline">{String(i + 1).padStart(2, "0")} </span>
                {g.label}
                {g.id === gid && (
                  <motion.span layoutId="skill-bar" className="absolute -left-4 top-1/2 hidden h-5 w-0.5 -translate-y-1/2 bg-accent lg:block" />
                )}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div key={gid} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <p className="display mb-8 max-w-xl text-2xl leading-snug text-fg/90">{group.blurb}</p>
                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((s) => {
                    const used = !!s.usedIn?.length;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          onClick={() => setPicked(picked?.name === s.name ? null : s)}
                          aria-pressed={picked?.name === s.name}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all hair",
                            picked?.name === s.name ? "border-accent bg-accent text-accent-ink" : "bg-bg hover:border-accent/60"
                          )}
                        >
                          {used && <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", picked?.name === s.name ? "bg-accent-ink" : "bg-accent")} />}
                          {s.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 min-h-[72px] rounded-xl border bg-bg/60 p-5 text-sm hair" aria-live="polite">
                  {picked ? (
                    <>
                      <p className="mb-2 font-medium">{picked.name}</p>
                      {picked.usedIn?.length ? (
                        <p className="flex flex-wrap items-center gap-2 text-muted">
                          Used in
                          {picked.usedIn.map((slug) => (
                            <Link key={slug} href={`/projects/${slug}`} className="rounded-full border px-2.5 py-0.5 text-fg transition-colors hair hover:border-accent hover:text-accent">
                              {titleOf(slug)}
                            </Link>
                          ))}
                        </p>
                      ) : (
                        <p className="text-muted">{picked.note ?? `Learned and practised; not part of the ${projects.length} projects shown here.`}</p>
                      )}
                    </>
                  ) : (
                    <p className="text-muted">
                      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                      A dot means I have used it in one of my projects. Select a technology to see which.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
