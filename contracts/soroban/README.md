# Soroban Contracts (placeholder)

On-chain contracts for Proof of Knowledge: Stellar Quest, written for
[Soroban](https://soroban.stellar.org).

## Status

Not implemented yet. Reserved so the monorepo's shape is right from day
one — see [`../../docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md).

## Arrives in Milestone 4 (Planet 4 — Soroban), likely including:

- A progress/XP contract players interact with directly as their first
  real Soroban transaction.
- An NFT-badge contract for on-chain achievements (Milestone 5).

## Planned shape (subject to change once implementation starts)

```
contracts/soroban/
├── progress/          # one crate per contract
│   ├── src/lib.rs
│   └── Cargo.toml
├── badges/
└── README.md
```

Each contract crate will get its own README with build/deploy/test
instructions once it exists — don't add contract code without one.
