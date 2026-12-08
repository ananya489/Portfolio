import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { timeline } from "@/data/experience";

export function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="wrap">
        <SectionHeading index="01" label="About">
          I like systems that can <em className="text-accent">show their evidence.</em>
        </SectionHeading>

        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-fg" : undefined}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-line/10 hair">
                {[
                  ["Degree", profile.education.degree],
                  ["University", profile.education.school],
                  ["Years", profile.education.years],
                  ["CGPA", profile.education.cgpa],
                ].map(([k, v]) => (
                  <div key={k} className="bg-bg p-4">
                    <dt className="eyebrow mb-1">{k}</dt>
                    <dd className="text-sm text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className="eyebrow mb-6">Timeline</p>
            <ol className="relative space-y-8 border-l pl-8 hair">
              {timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" aria-hidden />
                  <p className="font-mono text-xs text-accent">{t.when}</p>
                  <p className="mt-1 text-base text-fg">{t.title}</p>
                  <p className="text-sm text-muted">{t.sub}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
