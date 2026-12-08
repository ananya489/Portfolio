import { ArrowUpRight, Code2, Github } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { leetcodeFallback } from "@/data/achievements";
import { profile } from "@/data/profile";
import { getRepos } from "@/lib/github";
import { getLeetCode } from "@/lib/leetcode";

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <li>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-muted">{label}</span>
        <span className="font-mono text-fg">{value}</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-fg/10">
        <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(4, (value / Math.max(max, 1)) * 100)}%` }} />
      </div>
    </li>
  );
}

export async function Activity() {
  const [{ repos, live }, lc] = await Promise.all([getRepos(), getLeetCode()]);

  return (
    <section className="bg-surface/40 pb-24 md:pb-36">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        {/* GitHub */}
        <Reveal>
          <article className="card flex h-full flex-col p-6 sm:p-8">
            <header className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow mb-3 flex items-center gap-2"><Github size={13} /> GitHub</p>
                <h3 className="display text-3xl">
                  {live ? `${repos.length} public repositories` : "Public repositories"}
                </h3>
              </div>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost !px-4 !py-2">
                @{profile.githubUser} <ArrowUpRight size={14} />
              </a>
            </header>
            <ul className="divide-y hair">
              {repos.slice(0, 7).map((r) => (
                <li key={r.name}>
                  <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 py-3.5">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium transition-colors group-hover:text-accent">{r.name}</span>
                      {r.description && <span className="mt-0.5 block text-xs leading-relaxed text-muted">{r.description}</span>}
                    </span>
                    {r.language && <span className="mt-0.5 shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] text-muted hair">{r.language}</span>}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 font-mono text-[11px] text-muted">
              {live ? "Live from the GitHub API, refreshed hourly." : "GitHub API unavailable at build time. Showing a snapshot of my repositories."}{" "}
              Contribution graph is on my profile.
            </p>
          </article>
        </Reveal>

        {/* LeetCode */}
        <Reveal delay={0.1}>
          <article className="card flex h-full flex-col p-6 sm:p-8">
            <header className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow mb-3 flex items-center gap-2"><Code2 size={13} /> LeetCode</p>
                <h3 className="display text-3xl">
                  {lc ? <>{lc.total} problems solved</> : <>{leetcodeFallback.solved} problems solved</>}
                </h3>
              </div>
              <a href={profile.leetcode} target="_blank" rel="noreferrer" className="btn btn-ghost !px-4 !py-2">
                Profile <ArrowUpRight size={14} />
              </a>
            </header>

            {lc?.contest && (
              <dl className="mb-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border bg-line/10 hair">
                {[
                  ["Contest rating", lc.contest.rating.toLocaleString("en-US")],
                  ["Global rank", `Top ${lc.contest.topPercentage}%`],
                  ["Contests", String(lc.contest.attended)],
                ].map(([k, v]) => (
                  <div key={k} className="bg-bg p-3 sm:p-4">
                    <dt className="eyebrow mb-1 !text-[10px]">{k}</dt>
                    <dd className="display text-xl sm:text-2xl">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {lc ? (
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow mb-4">Difficulty</h4>
                  <ul className="space-y-3">
                    <Bar label="Easy" value={lc.difficulty.easy} max={lc.total} />
                    <Bar label="Medium" value={lc.difficulty.medium} max={lc.total} />
                    <Bar label="Hard" value={lc.difficulty.hard} max={lc.total} />
                  </ul>
                  <h4 className="eyebrow mb-4 mt-8">Languages</h4>
                  <ul className="space-y-3">
                    {lc.languages.map((l) => <Bar key={l.name} label={l.name} value={l.solved} max={lc.languages[0].solved} />)}
                  </ul>
                </div>
                <div>
                  <h4 className="eyebrow mb-4">Top topics</h4>
                  <ul className="space-y-3">
                    {lc.topics.map((t) => <Bar key={t.name} label={t.name} value={t.solved} max={lc.topics[0].solved} />)}
                  </ul>
                  {lc.badges.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {lc.badges.map((b) => <span key={b} className="rounded-full border px-3 py-1 text-xs hair">{b}</span>)}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between gap-6">
                <p className="text-sm leading-relaxed text-muted">
                  {leetcodeFallback.note}: contest rating {leetcodeFallback.contestRating} ({leetcodeFallback.contestTop.toLowerCase()}) across{" "}
                  {leetcodeFallback.contests} contests, with most solutions in C++. Live statistics could not be loaded right now; the full breakdown is on my public profile.
                </p>
                <div className="rounded-xl border border-dashed p-4 text-xs text-muted hair">
                  The count refreshes from LeetCode automatically when its API is reachable.
                </div>
              </div>
            )}
          </article>
        </Reveal>
      </div>
    </section>
  );
}
