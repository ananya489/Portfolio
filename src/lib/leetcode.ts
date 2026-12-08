import { profile } from "@/data/profile";

export interface LeetCodeStats {
  total: number;
  difficulty: { easy: number; medium: number; hard: number };
  languages: { name: string; solved: number }[];
  topics: { name: string; solved: number }[];
  badges: string[];
  contest: { rating: number; attended: number; topPercentage: number } | null;
}

const query = `query ($u: String!) {
  matchedUser(username: $u) {
    submitStats { acSubmissionNum { difficulty count } }
    languageProblemCount { languageName problemsSolved }
    tagProblemCounts {
      advanced { tagName problemsSolved }
      intermediate { tagName problemsSolved }
      fundamental { tagName problemsSolved }
    }
    badges { displayName }
  }
  userContestRanking(username: $u) { rating attendedContestsCount topPercentage }
}`;

/** Public LeetCode GraphQL endpoint. Returns null if unreachable so the UI can fall back honestly. */
export async function getLeetCode(): Promise<LeetCodeStats | null> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { u: profile.leetcodeUser } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const u = json?.data?.matchedUser;
    if (!u) return null;
    const ac: { difficulty: string; count: number }[] = u.submitStats.acSubmissionNum;
    const n = (d: string) => ac.find((x) => x.difficulty === d)?.count ?? 0;
    const tags = [
      ...(u.tagProblemCounts?.fundamental ?? []),
      ...(u.tagProblemCounts?.intermediate ?? []),
      ...(u.tagProblemCounts?.advanced ?? []),
    ] as { tagName: string; problemsSolved: number }[];
    return {
      total: n("All"),
      difficulty: { easy: n("Easy"), medium: n("Medium"), hard: n("Hard") },
      languages: (u.languageProblemCount as { languageName: string; problemsSolved: number }[])
        .map((l) => ({ name: l.languageName, solved: l.problemsSolved }))
        .sort((a, b) => b.solved - a.solved)
        .slice(0, 5),
      topics: tags
        .map((t) => ({ name: t.tagName, solved: t.problemsSolved }))
        .sort((a, b) => b.solved - a.solved)
        .slice(0, 8),
      badges: (u.badges as { displayName: string }[]).map((b) => b.displayName),
      contest: json?.data?.userContestRanking
        ? {
            rating: Math.round(json.data.userContestRanking.rating),
            attended: json.data.userContestRanking.attendedContestsCount,
            topPercentage: json.data.userContestRanking.topPercentage,
          }
        : null,
    };
  } catch {
    return null;
  }
}
