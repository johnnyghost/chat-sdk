import type {
  GitHubPR,
  GitHubRepo,
  GitHubReview,
  PRSummary,
  PRWithStatus,
} from "./types";

const GITHUB_API = "https://api.github.com";

function githubHeaders(): HeadersInit {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    "User-Agent": "chat-sdk-bot",
  };
}

export async function fetchUserRepos(): Promise<string[]> {
  const allRepos: string[] = [];
  let page = 1;

  while (true) {
    const res = await fetch(
      `${GITHUB_API}/user/repos?sort=updated&per_page=100&type=owner&page=${page}`,
      { headers: githubHeaders() },
    );
    if (!res.ok) break;
    const repos = (await res.json()) as GitHubRepo[];
    if (repos.length === 0) break;
    allRepos.push(...repos.map((r) => r.full_name));
    if (repos.length < 100) break;
    page++;
  }

  return allRepos;
}

export async function fetchRepoPRs(
  repo: string,
): Promise<{ prs: PRWithStatus[]; summary: PRSummary }> {
  const res = await fetch(
    `${GITHUB_API}/repos/${repo}/pulls?state=open&per_page=10&sort=updated`,
    { headers: githubHeaders() },
  );
  if (!res.ok)
    return {
      prs: [],
      summary: { open: 0, needsReview: 0, approved: 0, draft: 0 },
    };

  const prs = (await res.json()) as GitHubPR[];

  const prsWithStatus = await Promise.all(
    prs.map(async (pr) => {
      const reviewRes = await fetch(
        `${GITHUB_API}/repos/${repo}/pulls/${pr.number}/reviews`,
        { headers: githubHeaders() },
      );
      const reviews = reviewRes.ok
        ? ((await reviewRes.json()) as GitHubReview[])
        : [];
      const approved = reviews.some((r) => r.state === "APPROVED");
      const changesRequested = reviews.some(
        (r) => r.state === "CHANGES_REQUESTED",
      );

      let status = "Needs Review";
      if (pr.draft) status = "Draft";
      else if (approved) status = "Approved";
      else if (changesRequested) status = "Changes Requested";

      return {
        author: pr.user.login,
        status,
        title: `#${pr.number} ${pr.title}`,
        url: pr.html_url,
      };
    }),
  );

  const summary = {
    approved: prsWithStatus.filter((p) => p.status === "Approved").length,
    draft: prsWithStatus.filter((p) => p.status === "Draft").length,
    needsReview: prsWithStatus.filter((p) => p.status === "Needs Review")
      .length,
    open: prsWithStatus.length,
  };

  return { prs: prsWithStatus, summary };
}
