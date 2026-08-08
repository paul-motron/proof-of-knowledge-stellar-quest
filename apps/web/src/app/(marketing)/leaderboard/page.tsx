import { Trophy } from "lucide-react";

export const metadata = {
  title: "Leaderboard — Proof of Knowledge: Stellar Quest",
};

/** Placeholder — real rankings arrive with the XP/reward system. */
export default function LeaderboardPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <span className="flex size-14 items-center justify-center rounded-full border border-border/60 bg-card/60">
        <Trophy className="size-6 text-stellar-gold" aria-hidden />
      </span>
      <h1 className="text-xl font-semibold">Leaderboard coming soon</h1>
      <p className="text-sm text-muted-foreground">
        Once XP and badges ship, this page will rank explorers across the
        galaxy.
      </p>
    </div>
  );
}
