# Landing

Public marketing page (`/`): hero, game-loop explainer, galaxy/planet
preview, footer. No wallet-gated content lives here — that starts at
`/galaxy`.

## Files

- `components/hero.tsx` — headline, CTA (opens the wallet modal, or links
  to `/galaxy` once connected), starfield background.
- `components/starfield-background.tsx` — decorative animated stars + nebula blobs.
- `components/game-loop-diagram.tsx` — renders the product's game loop as a step sequence.
- `components/planet-preview-card.tsx` — one card per entry in `src/config/planets.ts`.
- `components/site-footer.tsx` — footer with license/GitHub link.
