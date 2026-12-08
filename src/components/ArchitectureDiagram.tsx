"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { PipelineStep } from "@/types";
import { StatusChip } from "@/components/ui/StatusChip";
import { cn } from "@/lib/cn";

export function ArchitectureDiagram({ title, steps }: { title: string; steps: PipelineStep[] }) {
  const [sel, setSel] = useState(0);
  const cur = steps[sel];

  return (
    <div className="card p-5 sm:p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">Architecture · {title}</p>
        <p className="font-mono text-[11px] text-muted">Select a step</p>
      </div>

      <ol className="relative grid gap-0 lg:grid-flow-col lg:auto-cols-fr">
        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          const nextPlanned = steps[i + 1]?.status === "planned";
          const active = i === sel;
          return (
            <li key={s.label} className="relative flex gap-4 pb-6 lg:flex-col lg:gap-3 lg:pb-0">
              {/* connector */}
              {!last && (
                <>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px lg:hidden",
                      nextPlanned ? "border-l border-dashed border-muted/60" : "bg-accent/50"
                    )}
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[calc(50%+18px)] top-[15px] hidden h-px w-[calc(100%-36px)] lg:block",
                      nextPlanned ? "border-t border-dashed border-muted/60" : "bg-accent/50"
                    )}
                  />
                </>
              )}
              <button
                type="button"
                onClick={() => setSel(i)}
                onMouseEnter={() => setSel(i)}
                onFocus={() => setSel(i)}
                aria-pressed={active}
                aria-label={`Step ${i + 1}: ${s.label}, ${s.status}`}
                className="relative z-10 flex gap-4 text-left lg:flex-col lg:items-center lg:gap-3 lg:text-center"
              >
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-300",
                    s.status === "planned" ? "border-dashed border-muted text-muted" : "border-accent/60 text-accent",
                    active && "scale-110 bg-accent text-accent-ink",
                    active && s.status === "planned" && "!bg-transparent !text-fg !border-fg"
                  )}
                >
                  {i + 1}
                </span>
                <span className="block pt-1 lg:pt-0">
                  <span className={cn("block text-sm font-medium leading-snug", active ? "text-fg" : "text-muted")}>
                    {s.label}
                  </span>
                  {s.status !== "implemented" && (
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-muted">
                      {s.status}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 min-h-[92px] rounded-xl border bg-bg/60 p-5 hair" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={sel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h4 className="text-base font-medium">{cur.label}</h4>
              <StatusChip status={cur.status} />
            </div>
            <p className="text-sm leading-relaxed text-muted">{cur.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
