# @stellarquest/api (placeholder)

Rust + [Axum](https://github.com/tokio-rs/axum) backend for Proof of
Knowledge: Stellar Quest.

## Status

Not implemented yet. This folder is reserved so the monorepo's shape is
right from day one — see
[`../../docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md).

## Arrives in Milestone 2, alongside:

- Auth: verifying a signed wallet challenge (Freighter / Stellar Wallet Kit) to issue a session.
- Progress endpoints: lesson/quiz completion, XP, streaks.
- PostgreSQL via [SQLx](https://github.com/launchbadge/sqlx) (or Prisma if the team decides a Node-based data layer is preferable — see the ADR that will land with Milestone 2).

## Planned shape (subject to change once implementation starts)

```
apps/api/
├── src/
│   ├── main.rs
│   ├── routes/       # one module per resource (auth, progress, planets, ...)
│   ├── models/
│   ├── db/           # SQLx pool + migrations
│   └── config.rs
├── migrations/
├── Cargo.toml
└── README.md
```
