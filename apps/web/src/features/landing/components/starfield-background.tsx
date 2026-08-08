"use client";

import { motion } from "framer-motion";

/**
 * Deterministic pseudo-random generator (mulberry32) so star positions are
 * identical on server and client — using `Math.random()` here would cause
 * a hydration mismatch since the server and browser would pick different
 * values.
 */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Star {
  top: string;
  left: string;
  size: number;
  delay: string;
}

const STAR_COUNT = 60;
const random = mulberry32(42);
const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
  top: `${(random() * 100).toFixed(2)}%`,
  left: `${(random() * 100).toFixed(2)}%`,
  size: 1 + Math.round(random() * 2),
  delay: `${(random() * 3.5).toFixed(2)}s`,
}));

/**
 * Ambient background: a starfield plus two soft nebula blobs. Purely
 * decorative — `aria-hidden` and `pointer-events-none` throughout.
 */
export function StarfieldBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full bg-foreground/70"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute -left-32 top-10 size-80 rounded-full bg-nebula-purple/20 blur-3xl"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/3 size-96 rounded-full bg-nebula-cyan/15 blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
