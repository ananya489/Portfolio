import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({ index, label, children }: { index: string; label: string; children: ReactNode }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-fg/20" />
        {label}
      </p>
      <h2 className="display max-w-3xl text-balance text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{children}</h2>
    </Reveal>
  );
}
