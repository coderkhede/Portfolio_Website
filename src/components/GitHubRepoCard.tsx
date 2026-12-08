import { ExternalLink, GitFork, Star } from "lucide-react";
import type { GitHubRepo } from "@/lib/github";

function formatPushed(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function GitHubRepoCard({
  repo,
  index,
}: {
  repo: GitHubRepo;
  index: number;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-ink p-5 transition hover:border-violet-accent/40">
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-xs text-mist">
          {String(index + 1).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-3 text-xs text-mist">
          {repo.fork ? (
            <span className="inline-flex items-center gap-1">
              <GitFork size={13} /> Fork
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <Star size={13} /> {repo.stars}
          </span>
        </div>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-frost">
        {repo.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">
        {repo.description || "Public repository on github.com/coderkhede."}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-mist">
        {repo.language ? (
          <span className="rounded-full border border-line px-2 py-1 text-zinc-300">
            {repo.language}
          </span>
        ) : null}
        <span>Updated {formatPushed(repo.pushedAt)}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <a
          href={repo.htmlUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-frost hover:text-violet-accent"
        >
          GitHub <ExternalLink size={14} />
        </a>
        {repo.homepage ? (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-mist hover:text-frost"
          >
            Live <ExternalLink size={14} />
          </a>
        ) : null}
      </div>
    </article>
  );
}
