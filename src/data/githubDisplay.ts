/**
 * Controls how public GitHub repos appear on the site.
 *
 * - Lower `order` sits higher (1 is the top card).
 * - `hidden: true` removes a repo even if it is public.
 * - Repos missing from this list still appear, after the pinned ones,
 *   newest push first. Pin them here when you want a fixed rank.
 * - Push this file to `main` so Vercel redeploys the new order.
 *   New GitHub repos show up on their own within about 5 minutes (ISR).
 */
export type GithubDisplayRule = {
  repo: string;
  order?: number;
  hidden?: boolean;
};

export const githubDisplay: GithubDisplayRule[] = [
  { repo: "Algirean_forest_fire_FWI_predictor", order: 1, hidden: false },
  { repo: "Data-Science", order: 2, hidden: false },
  { repo: "Inten-Project-JRE", order: 3, hidden: false },
  { repo: "Flight_reservation", order: 4, hidden: false },
  { repo: "Fastn", order: 5, hidden: false },
  { repo: "cpython", hidden: true },
];
