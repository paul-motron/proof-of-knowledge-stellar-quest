/**
 * The galaxy's planets. Each one teaches a Stellar concept.
 *
 * This is the single source of truth for planet metadata used by the
 * landing page's "The Galaxy" section and (later) the galaxy map. To add
 * a planet — including beyond the 5-planet MVP — append an entry here;
 * no other file needs to change. `accent` must match one of the
 * `--color-planet-*` tokens defined in `src/app/globals.css`.
 */

export type PlanetStatus = "available" | "locked" | "coming-soon";

export interface Planet {
  id: string;
  order: number;
  name: string;
  concept: string;
  tagline: string;
  /** Tailwind color token suffix, e.g. "planet-1" -> `bg-planet-1`. */
  accent: string;
  status: PlanetStatus;
}

export const planets: Planet[] = [
  {
    id: "wallet-fundamentals",
    order: 1,
    name: "Planet Wallet",
    concept: "Wallet Fundamentals",
    tagline: "Keys, seed phrases, and your first Stellar address.",
    accent: "planet-1",
    status: "available",
  },
  {
    id: "transactions",
    order: 2,
    name: "Planet Ledger",
    concept: "Transactions",
    tagline: "How operations, fees, and the ledger actually work.",
    accent: "planet-2",
    status: "coming-soon",
  },
  {
    id: "assets",
    order: 3,
    name: "Planet Trustline",
    concept: "Assets",
    tagline: "Issuing, trusting, and trading assets on Stellar.",
    accent: "planet-3",
    status: "coming-soon",
  },
  {
    id: "soroban",
    order: 4,
    name: "Planet Soroban",
    concept: "Smart Contracts",
    tagline: "Write and deploy your first Soroban contract.",
    accent: "planet-4",
    status: "coming-soon",
  },
  {
    id: "final-challenge",
    order: 5,
    name: "Planet Nova",
    concept: "Final Challenge",
    tagline: "Combine everything you've learned into one last mission.",
    accent: "planet-5",
    status: "coming-soon",
  },
];
