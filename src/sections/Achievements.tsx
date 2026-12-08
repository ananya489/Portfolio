import { Award, BadgeCheck, Code2, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, hackathon, leetcodeFallback } from "@/data/achievements";
import { profile } from "@/data/profile";

export function Achievements() {
  return (
    <section className="border-t bg-surface/40 py-24 hair md:pb-20 md:pt-36">
      <div className="wrap">
        <SectionHeading index="05" label="Achievements & certifications">
          Recognition, and <em className="text-accent">credentials I’ve earned.</em>
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <article className="card relative flex h-full flex-col justify-between gap-10 overflow-hidden p-7 sm:p-9">
              <div aria-hidden className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-accent/15 blur-3xl" />
              <Trophy className="text-accent" size={28} />
              <div>
                <p className="eyebrow mb-3">Hackathon</p>
                <h3 className="display text-3xl leading-tight sm:text-4xl">{hackathon.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{hackathon.detail}</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="card flex h-full flex-col justify-between gap-10 p-7 sm:p-9">
              <Code2 className="text-accent" size={28} />
              <div>
                <p className="eyebrow mb-3">Problem solving</p>
                <h3 className="display text-3xl leading-tight sm:text-4xl">{leetcodeFallback.solved} problems</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Solved on LeetCode, mostly in C++, across arrays, trees, graphs and dynamic programming. Contest rating{" "}
                  {leetcodeFallback.contestRating} ({leetcodeFallback.contestTop.toLowerCase()}). Live stats are below.{" "}
                  <a href={profile.leetcode} target="_blank" rel="noreferrer" className="text-fg underline decoration-accent/60 underline-offset-4">View profile</a>
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <article className="card flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:border-accent/40">
                <div className="flex items-center justify-between">
                  {c.issuer === "Oracle" ? <BadgeCheck className="text-accent" size={20} /> : <Award className="text-accent" size={20} />}
                  <span className="eyebrow">{[c.level, c.year].filter(Boolean).join(" · ")}</span>
                </div>
                <div>
                  <h3 className="text-base font-medium leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
