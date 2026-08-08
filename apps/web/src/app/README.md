# App (routes)

Next.js App Router. Keep files here **thin** — a page composes components
from `src/features/*`, it doesn't contain feature logic itself.

## Current routes

| Route            | Group        | Notes                                      |
| ----------------- | ------------ | ------------------------------------------- |
| `/`               | `(marketing)`| Landing page                                |
| `/roadmap`        | `(marketing)`| Static roadmap summary                      |
| `/leaderboard`    | `(marketing)`| Placeholder — real rankings ship with XP    |
| `/galaxy`         | —            | Wallet-gated placeholder (see `WalletGate`) |
| `/profile`        | —            | Wallet-gated placeholder                    |

`(marketing)` is a [route group](https://nextjs.org/docs/app/building-your-application/routing/route-groups) —
it organizes the public, ungated pages without affecting the URL. Add new
public pages there; add new wallet-gated pages as top-level route folders
wrapped in `<WalletGate>` (see `galaxy/page.tsx` for the pattern).

`layout.tsx` sets up the providers every page needs (theme, tooltips,
wallet context) and renders the shared `SiteHeader`/`SiteFooter`.
