<div align="center">

# Proof of Knowledge: Stellar Quest

**Learn the Stellar blockchain by exploring a galaxy — not by reading docs.**

[![CI](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/actions/workflows/ci.yml/badge.svg)](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Built on Stellar](https://img.shields.io/badge/built%20on-Stellar-7D00FF.svg)](https://stellar.org)
[![Open issues](https://img.shields.io/github/issues/paul-motron/proof-of-knowledge-stellar-quest.svg)](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/issues)
[![Last commit](https://img.shields.io/github/last-commit/paul-motron/proof-of-knowledge-stellar-quest.svg)](https://github.com/paul-motron/proof-of-knowledge-stellar-quest/commits/main)

[Getting Started](#getting-started) ·
[Documentation](#documentation) ·
[Contributing](#contributing) ·
[Roadmap](#roadmap)

</div>

---

## About

Proof of Knowledge: Stellar Quest is an open-source, gamified learning
platform for the Stellar blockchain. Instead of reading documentation,
players **complete missions**: they land on planets — each teaching one
core Stellar concept — and work through short lessons, interactive
puzzles, and quizzes that end in a **real blockchain action** on Stellar
testnet. Progress earns XP, badges, and Stellar-based rewards.

The UI aims for a modern, product-grade feel (think Linear, Vercel, and
Stripe) layered with a space/galaxy aesthetic, and the codebase is
deliberately structured — feature-first, documented per folder — so
outside contributors can add a planet, a lesson, or a mini-game without
touching core code. See [Design principles](#design-principles) below.

It's built in the open, milestone by milestone.

> **Status:** Milestone 1 — Foundation & Landing Experience is shipped.
> Jump to [Roadmap](#roadmap) for what's live today and what's next.

## Contents

- [About](#about)
- [Features](#features)
- [The game loop](#the-game-loop)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Design principles](#design-principles)
- [Roadmap](#roadmap)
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

See [Roadmap](#roadmap) for the milestone each item ships in.

## The game loop

Every planet in the galaxy runs the same loop, combining a short lesson
with a genuine on-chain action rather than a purely simulated one:

```
Connect Wallet → Choose Avatar → Land on Planet → Complete Lesson
      → Solve Interactive Challenge → Pass Quiz
      → Perform Real Blockchain Action → Earn XP
      → Receive Badge → Unlock Next Planet
```

Milestone 1 ships the shell for this loop (wallet connect, navigation,
wallet-gated routing) with the wallet step mocked; each following
milestone fills in one or more real planets end-to-end.

## Tech stack

| Layer      | Choice                                                                |
| ---------- | ---------------------------------------------------------------------- |
| Frontend   | Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui |
| Backend    | Rust, Axum *(arrives Milestone 2)*                                    |
| Blockchain | Soroban smart contracts, Stellar SDK *(arrives Milestone 4)*          |
| Database   | PostgreSQL via SQLx *(arrives Milestone 2)*                           |
| Auth       | Wallet auth — Freighter, Stellar Wallet Kit *(mocked in Milestone 1)* |
| Tooling    | pnpm workspaces, ESLint, Prettier, Vitest + React Testing Library, GitHub Actions CI |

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

## Design principles

- **Feature-first, not layer-first.** Code for one concern (e.g. the
  wallet flow) lives together in `apps/web/src/features/wallet/`, not
  scattered across shared `components/`, `hooks/`, `context/` folders —
  see [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).
- **Dark-mode-first.** The MVP only fully designs a dark theme; the
  theming layer is still built so a light theme can slot in later
  without touching component code.
- **Mock the parts that don't exist yet, honestly.** Wallet connection is
  a fully-typed context today, backed by a fake implementation clearly
  labeled as such — so the real Freighter/Stellar Wallet Kit integration
  in Milestone 2 is a drop-in swap, not a rewrite.
- **Every folder explains itself.** A new contributor should be able to
  answer "where does this go?" by reading folder READMEs, not by asking.
- **Interface polish inspired by** Linear, Vercel, Stripe, and Raycast;
  **learning-loop inspired by** Duolingo and Pokémon's sense of
  progression.

## Roadmap

| Milestone | Focus | Status |
| --- | --- | --- |
| 1 | Foundation & Landing Experience — architecture, design system, landing page, mock wallet UI | ✅ Shipped |
| 2 | Wallet Fundamentals & Transactions — real wallet connect, `apps/api`, Planets 1–2 | 🚧 Next |
| 3 | Assets — trustlines, issuing/trading, Planet 3 | ⏳ Planned |
| 4 | Soroban — first smart contract, on-chain XP, Planet 4 | ⏳ Planned |
| 5 | Final Challenge & Rewards — Planet 5, NFT badges, leaderboard | ⏳ Planned |

Full detail, including what's explicitly out of scope for each milestone,
lives in [`docs/ROADMAP.md`](./docs/ROADMAP.md).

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

PRs target `develop`, not `main` — `main` is a protected, always-deployable
branch (see [`CONTRIBUTING.md`](./CONTRIBUTING.md#branching) for the full
branching model).

## License

Licensed under the [MIT License](./LICENSE).
