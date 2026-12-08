import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHeading index="04" label="Experience">
          Learning how software is <em className="text-accent">actually shipped.</em>
        </SectionHeading>
        {experience.map((e) => (
          <Reveal key={e.org}>
            <article className="grid gap-8 border-t pt-8 hair lg:grid-cols-[280px_1fr] lg:gap-14">
              <header>
                <p className="font-mono text-xs text-accent">{e.dates}</p>
                <h3 className="display mt-3 text-3xl">{e.org}</h3>
                <p className="mt-1 text-sm text-fg">{e.role}</p>
                <p className="mt-3 inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted hair">
                  {e.kind}
                </p>
              </header>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow mb-4">Responsibilities</h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-muted">
                    {e.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="eyebrow mb-4">Key learning outcomes</h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-muted">
                    {e.outcomes.map((r) => (
                      <li key={r} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg/40" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
