import { WalletGate } from "@/features/wallet/components/wallet-gate";
import { planets } from "@/config/planets";

/**
 * Placeholder galaxy map. In Milestone 1 this only proves the wallet-gated
 * routing shell — the real map (planet navigation, avatar, progress) is
 * built starting Milestone 2.
 */
export default function GalaxyPage() {
  return (
    <WalletGate>
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-semibold">Welcome to the galaxy 🚀</h1>
        <p className="mt-2 text-muted-foreground">
          Planet navigation, avatars, and quests launch in the next
          milestone. For now, here&rsquo;s what&rsquo;s coming:
        </p>
        <ul className="mt-8 space-y-2 text-left">
          {planets
            .sort((a, b) => a.order - b.order)
            .map((planet) => (
              <li
                key={planet.id}
                className="rounded-lg border border-border/60 bg-card/40 px-4 py-3"
              >
                <span className="font-medium">{planet.name}</span>{" "}
                <span className="text-muted-foreground">— {planet.concept}</span>
              </li>
            ))}
        </ul>
      </div>
    </WalletGate>
  );
}
