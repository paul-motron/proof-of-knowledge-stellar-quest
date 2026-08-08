<div align="center">

# Proof of Knowledge: Stellar Quest

**Learn the Stellar blockchain by exploring a galaxy — not by reading docs.**

[![CI](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/actions/workflows/ci.yml/badge.svg)](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Built on Stellar](https://img.shields.io/badge/built%20on-Stellar-7D00FF.svg)](https://stellar.org)

[Getting Started](#getting-started) ·
[Documentation](#documentation) ·
[Contributing](#contributing) ·
[Roadmap](./docs/ROADMAP.md)

</div>

---

Proof of Knowledge: Stellar Quest is an open-source, gamified learning
platform for the Stellar blockchain. Players land on planets, each teaching
a core Stellar concept, and complete quests that combine short lessons,
interactive puzzles, quizzes, and **real blockchain actions** — earning XP,
badges, and Stellar-based rewards along the way.

It's built in the open, milestone by milestone, for eventual publication
through [Stellar Drips Wave](https://stellar.org).

> **Status:** Milestone 1 — Foundation & Landing Experience is shipped.
> See [`docs/ROADMAP.md`](./docs/ROADMAP.md) for what's live today and
> what's coming next.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## Features

| | |
| --- | --- |
| ✅ | Dark-mode-first, space-themed UI (landing page, navigation, design system) |
| ✅ | Wallet-connect flow and wallet-gated routing (mocked, pending Milestone 2) |
| 🚧 | Five-planet MVP curriculum: Wallets, Transactions, Assets, Soroban, Final Challenge |
| 🚧 | Lessons with explanations, interactive diagrams, mini-games, and quizzes |
| 🚧 | Real on-chain actions on Stellar testnet as part of each lesson |
| 🚧 | XP, levels, streaks, achievements, and NFT badge collection |
| 🚧 | Leaderboard and public profiles |

See [`docs/ROADMAP.md`](./docs/ROADMAP.md) for the milestone each item ships in.

## Tech stack

| Layer      | Choice                                                                |
| ---------- | ---------------------------------------------------------------------- |
| Frontend   | Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui |
| Backend    | Rust, Axum *(arrives Milestone 2)*                                    |
| Blockchain | Soroban smart contracts, Stellar SDK *(arrives Milestone 4)*          |
| Database   | PostgreSQL via SQLx *(arrives Milestone 2)*                           |
| Auth       | Wallet auth — Freighter, Stellar Wallet Kit *(mocked in Milestone 1)* |

## Getting started

**Requirements:** [Node](https://nodejs.org) 22+, [pnpm](https://pnpm.io) 9+.

```bash
git clone https://github.com/paul-motron/proof-of-knowledge-stellar-quest.git
cd proof-of-knowledge-stellar-quest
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
│   └── api/          # Rust/Axum backend (placeholder)
├── contracts/
│   └── soroban/       # Soroban smart contracts (placeholder)
├── packages/           # code shared across apps (empty for now)
└── docs/                # architecture, roadmap, contributor docs
```

Every folder has its own `README.md` explaining its purpose — start there
when exploring. See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for
the full rationale, including how to add a planet, a feature, or a
wallet-gated page without touching core code.

## Documentation

| Document                                             | Covers                                              |
| ------------------------------------------------------ | ----------------------------------------------------- |
| [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)         | How the project is organized, and why                |
| [`docs/ROADMAP.md`](./docs/ROADMAP.md)                   | Milestone plan, shipped vs. planned                  |
| [`docs/GOOD_FIRST_ISSUES.md`](./docs/GOOD_FIRST_ISSUES.md) | Starter tasks for new contributors                   |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md)                   | Setup, branching model, commit style, PR checklist   |
| [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)             | Community standards                                  |

## Contributing

Contributions are welcome, and the project is designed for them — feature
work lives in isolated, self-contained modules on purpose, so a first PR
shouldn't require understanding the whole codebase. Start with
[`CONTRIBUTING.md`](./CONTRIBUTING.md) for the workflow and
[`docs/GOOD_FIRST_ISSUES.md`](./docs/GOOD_FIRST_ISSUES.md) for a task to
pick up. Please also read the [Code of Conduct](./CODE_OF_CONDUCT.md).

## License

Licensed under the [MIT License](./LICENSE).
