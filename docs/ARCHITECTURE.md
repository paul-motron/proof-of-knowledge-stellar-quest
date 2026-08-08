# Architecture

This document explains the *shape* of the project and the reasoning
behind it, so contributors can find where something belongs without
having to ask. For what's actually implemented right now vs. planned,
see [`ROADMAP.md`](./ROADMAP.md).

## Monorepo layout

```
stellarquest/
├── apps/
│   ├── web/          # Next.js 15 frontend
│   └── api/          # Rust/Axum backend (placeholder — Milestone 2)
├── contracts/
│   └── soroban/       # Soroban smart contracts (placeholder — Milestone 4)
├── packages/          # code shared by 2+ apps (empty until something needs it)
├── docs/               # project-level documentation (this file, roadmap, good first issues)
└── package.json        # pnpm workspace root
```

We use a single repo (rather than separate repos for frontend/backend/
contracts) so that a feature spanning multiple layers — e.g. "Planet 4"
needing a lesson page, a progress API endpoint, and a Soroban contract —
can be reviewed and merged as one coherent change.

**pnpm workspaces** manage the JS/TS side (`apps/web`, and future
`packages/*`); Rust code (`apps/api`, `contracts/soroban`) will use its
own Cargo workspace once it exists. They're independent — you don't need
Rust installed to work on the frontend, or vice versa.

## Frontend: feature-first architecture

Inside `apps/web/src`, code is organized by **feature**, not by technical
layer:

```
src/
├── app/         # routes only — thin, composes features
├── features/    # self-contained modules: landing, navigation, wallet, theme, ...
├── components/  # shared UI primitives not tied to one feature (shadcn/ui)
├── config/      # typed, editable data (nav links, planets, site metadata)
└── lib/         # framework-agnostic utilities
```

A feature folder (e.g. `features/wallet/`) owns everything about that
concern: its components, hooks/state, and types. This is deliberate for
an open-source project with many small contributions:

- **Isolation** — adding "Planet 6" or a new mini-game means adding a new
  `features/*` folder, not editing a dozen shared files.
- **Discoverability** — "where's the wallet code?" has one answer:
  `features/wallet/`.
- **Safer reviews** — a PR that only touches `features/wallet/` is
  obviously scoped to the wallet.

Routes in `app/` stay thin: a `page.tsx` imports and composes components
from `features/*`, it doesn't contain feature logic itself.

## Extension points

The project is built so these common contributions don't require touching
core code:

| To add...        | Do this                                                                 |
| ----------------- | ------------------------------------------------------------------------ |
| A planet          | Add an entry to `apps/web/src/config/planets.ts` (+ a `--color-planet-N` token in `globals.css`) |
| A nav link        | Add an entry to `apps/web/src/config/nav-links.ts`                      |
| A wallet-gated page | Create a route, wrap it in `<WalletGate>` (see `app/galaxy/page.tsx`) |
| A new feature      | Create `apps/web/src/features/<name>/` with its own README             |
| A shadcn/ui component | `pnpm dlx shadcn@latest add <name>` from `apps/web`                 |

Lessons, quizzes, achievements, NFTs, and translations don't have a home
yet — they arrive with the content system in a later milestone. This file
will be updated with their extension points when that lands.

## Wallet state: designed for a real integration later

`features/wallet` currently mocks a wallet connection (see its README).
The public interface (`WalletContextValue` in `types.ts`) is written as
if it were already real — `connect(providerId)`, `disconnect()`,
`address`, `isConnected` — so that swapping the mock for real
`@stellar/freighter-api` / Stellar Wallet Kit calls in Milestone 2 doesn't
require changing any of the UI that consumes `useWallet()`.

## Design system

Tailwind CSS v4's CSS-based theming (`@theme` in `globals.css`) is the
source of truth for design tokens — colors, radii, and custom animation
keyframes are all defined there rather than in a JS config file. The
palette is **dark-mode-first**: only the dark theme is fully designed for
the MVP (see `features/theme/README.md` for how a light theme would slot
in later).

## Why not \[X\]?

- **No Turborepo/Nx yet** — with one real app (`apps/web`), a build
  orchestrator adds complexity without benefit. Revisit once `apps/api`
  and/or `packages/*` are real and build times matter.
- **No Prisma yet** — the backend doesn't exist yet either. SQLx is the
  default assumption for a Rust-only backend (per the project brief); a
  Prisma-based Node service is only worth it if there's a strong reason
  to introduce a second backend language, which isn't the plan.
