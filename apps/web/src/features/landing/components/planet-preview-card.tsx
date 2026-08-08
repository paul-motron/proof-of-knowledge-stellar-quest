import { Lock, Sparkles } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Planet } from "@/config/planets";

const STATUS_LABEL: Record<Planet["status"], string> = {
  available: "Available",
  "coming-soon": "Coming Soon",
  locked: "Locked",
};

/**
 * Tailwind's compiler only picks up class names it can see literally in
 * source, so building `bg-${planet.accent}` at runtime would silently
 * produce no styles. This map keeps every accent's classes fully
 * spelled-out so the compiler finds them, while `Planet.accent` stays a
 * simple string key.
 */
const ACCENT_CLASSES: Record<
  string,
  { bar: string; iconBg: string; iconText: string }
> = {
  "planet-1": {
    bar: "bg-planet-1",
    iconBg: "bg-planet-1/15",
    iconText: "text-planet-1",
  },
  "planet-2": {
    bar: "bg-planet-2",
    iconBg: "bg-planet-2/15",
    iconText: "text-planet-2",
  },
  "planet-3": {
    bar: "bg-planet-3",
    iconBg: "bg-planet-3/15",
    iconText: "text-planet-3",
  },
  "planet-4": {
    bar: "bg-planet-4",
    iconBg: "bg-planet-4/15",
    iconText: "text-planet-4",
  },
  "planet-5": {
    bar: "bg-planet-5",
    iconBg: "bg-planet-5/15",
    iconText: "text-planet-5",
  },
};

/** Decorative preview of one planet for the landing page's "Galaxy" section. */
export function PlanetPreviewCard({ planet }: { planet: Planet }) {
  const isAvailable = planet.status === "available";
  const accent = ACCENT_CLASSES[planet.accent];

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-border/60 bg-card/50 transition-transform hover:-translate-y-1",
      )}
    >
      <div
        className={cn(accent.bar, "absolute inset-x-0 top-0 h-1")}
        aria-hidden
      />
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <span
            className={cn(
              accent.iconBg,
              accent.iconText,
              "flex size-9 items-center justify-center rounded-full",
            )}
          >
            {isAvailable ? (
              <Sparkles className="size-4" aria-hidden />
            ) : (
              <Lock className="size-4" aria-hidden />
            )}
          </span>
          <Badge variant={isAvailable ? "default" : "secondary"}>
            {STATUS_LABEL[planet.status]}
          </Badge>
        </div>
        <CardTitle>{planet.name}</CardTitle>
        <CardDescription>{planet.concept}</CardDescription>
      </CardHeader>
      <p className="px-6 pb-6 text-sm text-muted-foreground">
        {planet.tagline}
      </p>
    </Card>
  );
}
