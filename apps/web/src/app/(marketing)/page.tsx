import { Hero } from "@/features/landing/components/hero";
import { GameLoopDiagram } from "@/features/landing/components/game-loop-diagram";
import { PlanetPreviewCard } from "@/features/landing/components/planet-preview-card";
import { planets } from "@/config/planets";

export default function LandingPage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <h2 className="mb-12 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
          How it works
        </h2>
        <GameLoopDiagram />
      </section>

      <section className="border-t border-border/60 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
            The Galaxy
          </h2>
          <p className="mx-auto mb-12 max-w-md text-balance text-center text-muted-foreground">
            Five planets, five Stellar concepts. Land on one to start your mission.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {planets
              .sort((a, b) => a.order - b.order)
              .map((planet) => (
                <PlanetPreviewCard key={planet.id} planet={planet} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
