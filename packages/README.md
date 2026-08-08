# Packages

Shared code used by more than one app. Nothing lives here yet — everything
Milestone 1 needs is local to `apps/web`. These are reserved so extraction
has an obvious home once something is actually shared.

- [`ui/`](./ui) — cross-app component library (only makes sense once there's a second frontend consumer).
- [`config/`](./config) — shared ESLint/TypeScript/Tailwind config.
- [`types/`](./types) — shared TypeScript types (e.g. a quest/lesson schema used by both `web` and a future `api` client).

**Don't add a package "just in case."** Extract into one of these only
when a second consumer actually needs the code — see
[`../CONTRIBUTING.md`](../CONTRIBUTING.md).
