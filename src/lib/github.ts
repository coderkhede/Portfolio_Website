import { githubDisplay } from "@/data/githubDisplay";

export type GitHubRepo = {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  pushedAt: string;
  homepage: string | null;
  fork: boolean;
};

type GithubApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  homepage: string | null;
  fork: boolean;
  private: boolean;
};

const GITHUB_USER = "coderkhede";

export async function fetchGithubRepos(): Promise<GitHubRepo[]> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "prakhar-khedekar-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated&type=owner`,
    { headers, next: { revalidate: 300 } },
  );

  if (!response.ok) return [];

  const data = (await response.json()) as GithubApiRepo[];
  return data
    .filter((repo) => !repo.private)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      htmlUrl: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      pushedAt: repo.pushed_at,
      homepage: repo.homepage || null,
      fork: repo.fork,
    }));
}

export function orderGithubRepos(repos: GitHubRepo[]): GitHubRepo[] {
  const policy = new Map(
    githubDisplay.map((rule) => [rule.repo.toLowerCase(), rule]),
  );

  const visible = repos.filter((repo) => {
    const rule = policy.get(repo.name.toLowerCase());
    if (rule?.hidden) return false;
    if (!rule && repo.fork && repo.name.toLowerCase() === "cpython") return false;
    return true;
  });

  const pinned = visible
    .filter((repo) => policy.get(repo.name.toLowerCase())?.order != null)
    .sort(
      (a, b) =>
        (policy.get(a.name.toLowerCase())!.order ?? 0) -
        (policy.get(b.name.toLowerCase())!.order ?? 0),
    );

  const rest = visible
    .filter((repo) => policy.get(repo.name.toLowerCase())?.order == null)
    .sort(
      (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime(),
    );

  return [...pinned, ...rest];
}

export async function getOrderedGithubRepos() {
  const repos = await fetchGithubRepos();
  return orderGithubRepos(repos);
}
