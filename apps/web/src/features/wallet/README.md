# Wallet

UI and state for connecting a Stellar wallet.

## Status: mocked (Milestone 1)

`wallet-provider.tsx` fakes a connection — `connect()` waits ~600ms and then
sets a fabricated address in state. **No `@stellar/freighter-api` or Stellar
Wallet Kit calls happen yet, and no real signing occurs.** This lets the
rest of the app (nav, gated routes, profile) be built against a stable
`useWallet()` interface now.

## Replacing the mock (Milestone 2)

1. Implement `connect`/`disconnect` in `wallet-provider.tsx` using the real
   `@stellar/freighter-api` / Stellar Wallet Kit SDKs, keyed off
   `WalletProviderId`.
2. Keep the `WalletContextValue` shape in `types.ts` — everything consuming
   `useWallet()` (nav, gated pages) is written against it and shouldn't
   need to change.
3. Add error states (rejected connection, wallet not installed) to
   `WalletState` as needed.

## Files

- `types.ts` — public contract (`WalletState`, `WalletContextValue`, provider options).
- `wallet-provider.tsx` — context provider + `useWallet()` hook (mock implementation).
- `components/wallet-connect-button.tsx` — connect/disconnect entry point.
- `components/wallet-connect-modal.tsx` — provider picker dialog.
- `components/wallet-status-pill.tsx` — connected-address chip for the nav.
- `components/wallet-gate.tsx` — gates a page behind `isConnected`, used by `/galaxy` and `/profile`.
