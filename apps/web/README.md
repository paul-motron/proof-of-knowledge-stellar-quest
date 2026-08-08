# @stellarquest/web

The Next.js 15 frontend for Proof of Knowledge: Stellar Quest.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
shadcn/ui · Framer Motion · `next-themes`.

## Development

From the **repo root** (this app is a pnpm workspace member):

```bash
pnpm install
pnpm --filter @stellarquest/web dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other useful scripts (run from repo root or with `pnpm --filter @stellarquest/web <script>`):

```bash
pnpm --filter @stellarquest/web lint        # ESLint
pnpm --filter @stellarquest/web typecheck   # tsc --noEmit
pnpm --filter @stellarquest/web test        # Vitest
pnpm --filter @stellarquest/web build       # production build
```

## Structure

This app uses **feature-first architecture** — see
[`../../docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md) for the full
rationale. In short:

```
src/
├── app/         # Next.js routes (App Router) — thin; composes features
├── features/    # self-contained feature modules (landing, navigation, wallet, theme)
├── components/  # shared UI primitives (shadcn/ui) not tied to one feature
├── config/      # typed, editable app data (nav links, planets, site metadata)
└── lib/         # small framework-agnostic utilities
```

Each folder under `features/` has its own README explaining its purpose
and current status — start there if you're adding a new feature.

## Adding a shadcn/ui component

```bash
pnpm dlx shadcn@latest add <component>
```

Run it from `apps/web` so it lands in `src/components/ui`.
