# Good First Issues

Starter tasks for first-time contributors, grouped by how much of the
codebase you need to touch. Pick one, open an issue (or comment on an
existing one) to claim it, then see [`CONTRIBUTING.md`](../CONTRIBUTING.md)
for the workflow.

## No code changes

- Fix a typo or unclear sentence in any `README.md`.
- Improve the wording of a placeholder page's copy (`/leaderboard`, `/galaxy`).

## Small, self-contained (1 file)

- Add a new planet to `apps/web/src/config/planets.ts` (needs a matching
  `--color-planet-N` token in `globals.css`) — even if its lesson doesn't
  exist yet, it can show as `"coming-soon"`.
- Add a nav link to `apps/web/src/config/nav-links.ts`.
- Improve `WalletConnectModal`'s copy or add a loading skeleton state.
- Add a unit test for a component in `src/features/*` that doesn't have one yet.

## Small, a couple of files

- Add a light theme: design token values for `:root` in `globals.css`
  (see `features/theme/README.md`), plus a toggle button in the nav using
  `useTheme()` from `next-themes`.
- Add an empty/loading state to `WalletGate` for the brief moment before
  wallet state is known (currently instant since it's mocked, but real
  wallet detection in Milestone 2 won't be).
- Improve keyboard/focus handling in `MobileNav` or `WalletConnectModal`.

## Medium (new, isolated feature)

- Add a new mini-game shell under `features/` (e.g. `features/memory-cards/`)
  with no real lesson wired up yet — just the component and a demo route,
  following the pattern in `features/wallet` or `features/landing`.
- Add an i18n foundation (a `features/i18n` or similar) so translations
  have a designed home before real translation work starts.

## Before opening a PR

- Run `pnpm lint`, `pnpm typecheck`, and `pnpm test` from the repo root.
- Add/update a README if you added a folder.
- Use a [Conventional Commit](https://www.conventionalcommits.org/) message.

Don't see anything that fits? Open an issue describing what you'd like to
work on — especially if it's about closing a gap you noticed that isn't
listed here.
