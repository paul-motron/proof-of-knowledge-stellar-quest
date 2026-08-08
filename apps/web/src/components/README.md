# Components

Shared, presentational UI that isn't specific to one feature.

- `ui/` — [shadcn/ui](https://ui.shadcn.com) primitives (`Button`, `Card`,
  `Dialog`, ...). These are generated/vendored via the shadcn CLI — see
  the root [`apps/web/README.md`](../../README.md) for how to add one.
  Edit them directly like any other project file; they're not an npm
  dependency.

Feature-specific components (e.g. the wallet-connect button, the site
header) live under `src/features/<feature>/components/` instead, next to
the feature they belong to.
