# Roadmap

Proof of Knowledge: Stellar Quest is built milestone by milestone, in the
open. Each milestone below is scoped to be independently reviewable and
shippable. Milestones after the current one are subject to change based on
what's learned along the way.

## Milestone 1 — Foundation & Landing Experience ✅

- pnpm monorepo scaffold (`apps/web`, placeholders for `apps/api`, `contracts/soroban`, `packages/*`)
- Next.js 15 + TypeScript + Tailwind v4 + shadcn/ui, dark-mode-first design system
- Landing page: hero, game-loop explainer, galaxy/planet preview
- Site navigation (desktop + mobile)
- Mock wallet-connect UI, wallet-gated routing pattern (`/galaxy`, `/profile`)
- Project documentation, lint/typecheck/test scripts, CI

## Milestone 2 — Wallet Fundamentals & Transactions

- Real wallet connection via `@stellar/freighter-api` and Stellar Wallet Kit
- `apps/api` stood up (Axum, PostgreSQL via SQLx, session auth from a signed wallet challenge)
- Planet 1 (Wallet Fundamentals) and Planet 2 (Transactions): lesson content, quiz, first real testnet transaction
- XP awarded and persisted for the first time

## Milestone 3 — Assets

- Planet 3: trustlines, issuing and trading assets on testnet
- Inventory foundation (assets/badges a player holds)

## Milestone 4 — Soroban

- `contracts/soroban` stood up with a first real contract (on-chain progress/XP tracking)
- Planet 4: write and deploy a minimal Soroban contract as the lesson's practical action

## Milestone 5 — Final Challenge & Rewards

- Planet 5: a combined challenge drawing on Planets 1–4
- NFT badge collection, achievements, leaderboard, daily streaks

## Beyond the MVP

Not scheduled yet, but explicitly designed for: additional planets,
translations, more mini-game types (memory cards, code puzzles, escape
room), and community-contributed lessons/quizzes. See
[`GOOD_FIRST_ISSUES.md`](./GOOD_FIRST_ISSUES.md) for how to start.
