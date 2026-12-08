# Prakhar Khedekar — Portfolio

Editorial personal site for [Prakhar Khedekar](https://github.com/coderkhede) (`coderkhede`).

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: copy `.env.example` to `.env.local` and set `GITHUB_TOKEN` so the live repo list is less likely to hit GitHub’s unauthenticated rate limit.

## Content

- Resume, bio, location, case studies, and skills: `src/data/portfolio.ts`
- **Which GitHub repos show, and in what order:** `src/data/githubDisplay.ts`
  - Lower `order` is higher on the page (`1` is first).
  - `hidden: true` removes a public repo.
  - A new public repo that is not listed still appears, after the pinned ones, newest push first.
- Served resume PDF: `public/prakhar-khedekar-resume.pdf` (source file in `resume/`)

The Projects page and the home strip call the GitHub API and cache the result for 5 minutes (`revalidate: 300`). A new repo, description, language, or homepage on GitHub shows up on the live site without editing this codebase. Changing rank or hiding a repo is a commit to `githubDisplay.ts`.

## Deploy on Vercel (live updates)

1. Push this portfolio to a GitHub repository (production branch: `main`).
2. In [Vercel](https://vercel.com), **Add New Project** and import that repository. Framework preset is Next.js (`vercel.json`).
3. Optional environment variable: `GITHUB_TOKEN` (a classic or fine-grained token with public-repo read access).
4. Deploy. Every push to `main` rebuilds the site (resume, copy, project order).
5. Other repositories under `coderkhede` refresh on the deployed site about every five minutes via ISR. No extra Vercel project is required for those repos.

You connect GitHub and Vercel once in the Vercel dashboard. After that, `git push` to `main` is the update path for this website.
