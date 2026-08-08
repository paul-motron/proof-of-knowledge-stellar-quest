import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Milestone {
  title: string;
  summary: string;
  status: "done" | "in-progress" | "planned";
}

const MILESTONES: Milestone[] = [
  {
    title: "Milestone 1 — Foundation & Landing Experience",
    summary: "Architecture, design system, landing page, navigation, mock wallet UI.",
    status: "done",
  },
  {
    title: "Milestone 2 — Wallet Fundamentals & Transactions",
    summary: "Real Freighter / Stellar Wallet Kit connection, Planet 1 & 2 lessons.",
    status: "planned",
  },
  {
    title: "Milestone 3 — Assets",
    summary: "Planet 3: trustlines, issuing and trading assets.",
    status: "planned",
  },
  {
    title: "Milestone 4 — Soroban",
    summary: "Planet 4: first Soroban smart contract, on-chain XP tracking.",
    status: "planned",
  },
  {
    title: "Milestone 5 — Final Challenge & Rewards",
    summary: "Planet 5, NFT badges, leaderboard, achievements.",
    status: "planned",
  },
];

const STATUS_VARIANT: Record<Milestone["status"], "default" | "secondary"> = {
  done: "default",
  "in-progress": "default",
  planned: "secondary",
};

const STATUS_LABEL: Record<Milestone["status"], string> = {
  done: "Shipped",
  "in-progress": "In Progress",
  planned: "Planned",
};

export const metadata = {
  title: "Roadmap — Proof of Knowledge: Stellar Quest",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">Roadmap</h1>
      <p className="mt-2 text-muted-foreground">
        Built milestone by milestone, in the open. See{" "}
        <code className="rounded bg-muted px-1 py-0.5 text-sm">docs/ROADMAP.md</code>{" "}
        in the repo for full detail.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {MILESTONES.map((milestone) => (
          <Card key={milestone.title} className="border-border/60 bg-card/50">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <CardTitle className="text-base">{milestone.title}</CardTitle>
                <Badge variant={STATUS_VARIANT[milestone.status]}>
                  {STATUS_LABEL[milestone.status]}
                </Badge>
              </div>
              <CardDescription>{milestone.summary}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
