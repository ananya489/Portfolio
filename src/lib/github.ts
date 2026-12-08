import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  url: string;
  pushedAt?: string;
}

/** Snapshot taken from the repository audit. Used only if the GitHub API is unreachable. */
export const repoSnapshot: Repo[] = [
  { name: "EvalGuard", description: "Multi-model LLM evaluation and regression testing platform.", language: "Python", url: "https://github.com/ananya489/EvalGuard" },
  { name: "FaithfulMed", description: "Evidence-grounded medical QA with hybrid retrieval and claim extraction.", language: "Python", url: "https://github.com/ananya489/FaithfulMed" },
  { name: "Bhoomi_Setu", description: "Land record digitization and validation portal (team project).", language: "TypeScript", url: "https://github.com/ananya489/Bhoomi_Setu" },
  { name: "Rag_Chatbot_System", description: "Privacy-first hybrid retrieval AI assistant.", language: "Python", url: "https://github.com/ananya489/Rag_Chatbot_System" },
  { name: "euron-mental-health-chatbot", description: "Supportive emotion-aware chatbot prototype.", language: "Python", url: "https://github.com/ananya489/euron-mental-health-chatbot" },
  { name: "FAST_API", description: "FastAPI and Pydantic practice project.", language: "Python", url: "https://github.com/ananya489/FAST_API" },
  { name: "Kestrel-Warranty-Claim-Review", description: "Policy-aware warranty fraud risk scoring with time-based validation.", language: "Python", url: "https://github.com/ananya489/Kestrel-Warranty-Claim-Review" },
  { name: "LeetCode-Solutions", description: "My LeetCode solutions in C++.", language: "C++", url: "https://github.com/ananya489/LeetCode-Solutions" },
];

export async function getRepos(): Promise<{ repos: Repo[]; live: boolean }> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as {
      name: string;
      description: string | null;
      language: string | null;
      html_url: string;
      pushed_at: string;
      fork: boolean;
    }[];
    const repos = data
      .filter((r) => !r.fork)
      .map((r) => ({ name: r.name, description: r.description, language: r.language, url: r.html_url, pushedAt: r.pushed_at }));
    if (!repos.length) throw new Error("empty");
    // Show the repositories behind the portfolio projects first, in project order, then the rest by recent activity.
    const pinned = projects.map((p) => p.repo.toLowerCase());
    const rank = (r: Repo) => {
      const i = pinned.indexOf(r.url.toLowerCase());
      return i === -1 ? pinned.length : i;
    };
    repos.sort((a, b) => rank(a) - rank(b));
    return { repos, live: true };
  } catch {
    return { repos: repoSnapshot, live: false };
  }
}
