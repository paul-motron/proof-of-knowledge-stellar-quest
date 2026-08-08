# Lib

Small, framework-agnostic utility functions with no React/Next.js
dependency beyond what's already used app-wide.

- `utils.ts` — `cn()`, the shadcn/ui class-merging helper.
- `format.ts` — display formatters (e.g. `formatAddress` for truncating a Stellar public key).

Keep this folder for pure functions. Anything that needs React state or
context belongs in a feature's own folder instead.
