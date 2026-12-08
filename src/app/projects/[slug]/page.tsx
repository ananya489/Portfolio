import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Reveal } from "@/components/ui/Reveal";
import { StatusChip } from "@/components/ui/StatusChip";
import { Tag } from "@/components/ui/Tag";
import { ProjectVisual } from "@/components/visuals";
import { getProject, projects } from "@/data/projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.title}: ${p.headline}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} · Ananya Rajput`, description: p.summary },
  };
}

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="eyebrow mb-5">{children}</h2>;
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Nav onHome={false} />
      <main id="main" className="pb-24 pt-28 md:pt-36">
        <div className="wrap">
          <Link href="/#projects" className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
            <ArrowLeft size={15} /> All projects
          </Link>

          <header className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-4">
                {String(i + 1).padStart(2, "0")} · {p.categories.join(" · ")}
              </p>
              <h1 className="display text-5xl leading-[0.95] sm:text-7xl">{p.title}</h1>
              <p className="display mt-4 max-w-2xl text-2xl text-accent sm:text-3xl">{p.headline}</p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <Github size={15} /> View repository <ArrowUpRight size={14} />
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
            <div className="card group aspect-[16/10] overflow-hidden bg-bg/40">
              <ProjectVisual name={p.visual} />
            </div>
          </header>

          <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3 text-sm hair">
            <span className="eyebrow">Status</span>
            <span className="text-fg/90">{p.statusLine}</span>
            {p.contribution.kind === "team" && <span className="rounded-full border border-warn/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-warn">Team project</span>}
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <H>The problem</H>
              <p className="text-lg leading-relaxed">{p.problem}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <H>The solution</H>
              <p className="text-lg leading-relaxed text-muted">{p.solution}</p>
            </Reveal>
          </div>

          <div className="mt-20">
            <Reveal>
              <ArchitectureDiagram title={p.pipelineTitle} steps={p.pipeline} />
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-line/10 hair md:grid-cols-4">
            {p.facts.map((f) => (
              <div key={f.label} className="bg-bg p-5">
                <dt className="eyebrow mb-2">{f.label}</dt>
                <dd className="display text-xl sm:text-2xl">{f.value}</dd>
                {f.source && <p className="mt-2 text-[11px] leading-snug text-muted">{f.source}</p>}
              </div>
            ))}
          </dl>

          <section className="mt-24" aria-labelledby="features">
            <H>Key engineering features</H>
            <ul className="divide-y border-y hair">
              {p.features.map((f) => (
                <li key={f.title} className="grid gap-3 py-5 md:grid-cols-[260px_1fr_auto] md:items-start md:gap-8">
                  <h3 className="text-base font-medium">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{f.detail}</p>
                  <StatusChip status={f.status} className="w-fit" />
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-24 grid gap-12 md:grid-cols-2 md:gap-16">
            <section>
              <H>{p.contribution.kind === "team" ? "My contribution (team project)" : "My contribution"}</H>
              <p className="text-lg leading-relaxed">{p.contribution.text}</p>
              <H>
                <span className="mt-10 block">Tech stack</span>
              </H>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </section>
            <section>
              <H>Engineering decisions</H>
              <ul className="space-y-3 text-sm leading-relaxed text-muted">
                {p.decisions.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {d}
                  </li>
                ))}
              </ul>
              <H>
                <span className="mt-10 block">Limitations & what’s next</span>
              </H>
              <ul className="space-y-3 text-sm leading-relaxed text-muted">
                {p.limits.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warn" />
                    {d}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <nav aria-label="More projects" className="mt-24 grid gap-px overflow-hidden rounded-2xl border bg-line/10 hair sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}`} className="group bg-bg p-6 transition-colors hover:bg-surface">
              <p className="eyebrow mb-2 flex items-center gap-2"><ArrowLeft size={13} /> Previous</p>
              <p className="display text-2xl group-hover:text-accent">{prev.title}</p>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group bg-bg p-6 text-right transition-colors hover:bg-surface">
              <p className="eyebrow mb-2 flex items-center justify-end gap-2">Next <ArrowRight size={13} /></p>
              <p className="display text-2xl group-hover:text-accent">{next.title}</p>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
