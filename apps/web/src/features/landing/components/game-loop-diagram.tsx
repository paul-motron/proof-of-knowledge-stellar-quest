import {
  Wallet,
  UserRound,
  Rocket,
  BookOpen,
  PencilRuler,
  ClipboardCheck,
  Link2,
  Trophy,
  Award,
} from "lucide-react";

const STEPS = [
  { label: "Connect Wallet", icon: Wallet },
  { label: "Choose Avatar", icon: UserRound },
  { label: "Land on Planet", icon: Rocket },
  { label: "Complete Lesson", icon: BookOpen },
  { label: "Solve Challenge", icon: PencilRuler },
  { label: "Pass Quiz", icon: ClipboardCheck },
  { label: "On-chain Action", icon: Link2 },
  { label: "Earn XP & Badge", icon: Trophy },
  { label: "Unlock Next Planet", icon: Award },
] as const;

/** Visualizes the game loop from the product spec as a horizontal (wrapping) step sequence. */
export function GameLoopDiagram() {
  return (
    <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-6">
      {STEPS.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.label} className="flex items-center gap-3">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex size-11 items-center justify-center rounded-full border border-border/60 bg-card/60">
                <Icon className="size-5 text-primary" aria-hidden />
              </div>
              <span className="max-w-20 text-xs text-muted-foreground">
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span className="hidden text-muted-foreground/40 sm:inline" aria-hidden>
                →
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
