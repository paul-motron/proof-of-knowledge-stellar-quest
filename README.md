# Proof of Knowledge: Stellar Quest

A gamified learning platform built on the Stellar blockchain. Players
explore a galaxy — one planet per Stellar concept — completing lessons,
puzzles, and real blockchain interactions to earn XP, achievements, NFT
badges, and Stellar-based rewards.

Instead of reading documentation, you complete missions.

This project is being built in the open, milestone by milestone, for
eventual publication through [Stellar Drips Wave](https://stellar.org).

> **Status:** Milestone 1 — Foundation & Landing Experience. See
> [`docs/ROADMAP.md`](./docs/ROADMAP.md) for what's shipped and what's next.

## Tech stack

| Layer         | Choice                                                              |
| ------------- | -------------------------------------------------------------------- |
| Frontend      | Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui |
| Backend       | Rust, Axum *(arrives Milestone 2)*                                    |
| Blockchain    | Soroban smart contracts, Stellar SDK *(arrives Milestone 4)*          |
| Database      | PostgreSQL via SQLx *(arrives Milestone 2)*                           |
| Auth          | Wallet auth — Freighter, Stellar Wallet Kit *(mocked in Milestone 1)* |

## Getting started

Requirements: **Node 20+**, **[pnpm](https://pnpm.io) 9+**.

```bash
git clone <repo-url>
cd stellarquest
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts (run from the repo root):

```bash
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit
pnpm test        # Vitest + React Testing Library
pnpm build       # production build
pnpm format      # Prettier --write
```

## Project structure

```
stellarquest/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/           # Rust/Axum backend (placeholder)
├── contracts/
│   └── soroban/        # Soroban smart contracts (placeholder)
├── packages/            # code shared across apps (empty for now)
└── docs/                 # architecture, roadmap, contributor docs
```

Every folder has its own `README.md` explaining its purpose — start there
when exploring. See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for
the full rationale, including how to add a planet, a feature, or a
wallet-gated page without touching core code.

## Contributing

Contributions are welcome and this project is designed for them — see
[`CONTRIBUTING.md`](./CONTRIBUTING.md) for the workflow and
[`docs/GOOD_FIRST_ISSUES.md`](./docs/GOOD_FIRST_ISSUES.md) for starter
tasks. Please also read the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Documentation

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — how the project is organized and why.
- [`docs/ROADMAP.md`](./docs/ROADMAP.md) — milestone plan.
- [`docs/GOOD_FIRST_ISSUES.md`](./docs/GOOD_FIRST_ISSUES.md) — where to start contributing.
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — setup, branching, commit style, PR checklist.

## License

[MIT](./LICENSE)
