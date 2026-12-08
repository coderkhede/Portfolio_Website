import { getOrderedGithubRepos } from "@/lib/github";
import { GitHubRepoCard } from "@/components/GitHubRepoCard";
import { SectionHeader } from "@/components/SectionHeader";

export async function LiveGitHub({
  compact = false,
  embedded = false,
}: {
  compact?: boolean;
  embedded?: boolean;
}) {
  const repos = await getOrderedGithubRepos();
  const shown = compact ? repos.slice(0, 4) : repos;

  return (
    <section
      id={compact ? undefined : "github"}
      className={embedded ? "pt-16" : "mx-auto max-w-5xl px-4 py-16 sm:px-6"}
    >
      <SectionHeader
        eyebrow="GitHub · live"
        title={compact ? "What is public right now." : "Every public repo, in the order you set."}
        description="Pulled from github.com/coderkhede and refreshed about every five minutes on the live site. Rank and visibility live in src/data/githubDisplay.ts — lower order is higher on the page."
      />
      {shown.length === 0 ? (
        <p className="text-sm text-mist">
          GitHub did not return repositories just now. The case studies above are still the curated record.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((repo, index) => (
            <GitHubRepoCard key={repo.htmlUrl} repo={repo} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
