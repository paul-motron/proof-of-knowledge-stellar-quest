# Contributing

Thanks for considering a contribution to Proof of Knowledge: Stellar
Quest! This project is built to be approachable for first-time open-source
contributors — if something here is unclear, that's a bug, please open an
issue about the docs themselves.

## Getting set up

```bash
git clone https://github.com/paul-motron/proof-of-knowledge-stellar-quest.git
cd proof-of-knowledge-stellar-quest
pnpm install
pnpm dev   # runs the web app at http://localhost:3000
```

Requirements: Node 22+, [pnpm](https://pnpm.io) 9+. See the root
[`README.md`](./README.md) for the full setup guide.

## Before you start

- Check [`docs/GOOD_FIRST_ISSUES.md`](./docs/GOOD_FIRST_ISSUES.md) if
  you're not sure where to start.
- For anything bigger than a small fix, open an issue first to discuss
  the approach before writing code — it avoids wasted work.
- Read [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) to understand
  where new code belongs (this project uses **feature-first**
  architecture — most changes live entirely inside one
  `src/features/<name>/` folder).

## Branching

- `main` — always deployable.
- `develop` — integration branch; feature work merges here first.
- `feature/<short-description>` — new functionality.
- `bugfix/<short-description>` — bug fixes.
- `docs/<short-description>` — documentation only.

Branch off `develop` (not `main`) for day-to-day work.

`main` is a protected branch: changes land via a PR (from `develop`) that
must pass CI and the PR-target-branch check — no force-pushes or branch
deletion. Approvals aren't required, so a maintainer can merge as soon as
checks are green.

## Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <description>

feat(web): add memory-cards mini-game shell
fix(wallet): handle rejected connection in mock provider
docs: clarify planet accent color setup
chore: bump next to 15.6
```

Common types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`.

## Code quality

Run these from the repo root before opening a PR:

```bash
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit
pnpm test        # Vitest
pnpm build       # production build
```

Rust code (once `apps/api` / `contracts/soroban` exist) should pass
`cargo fmt --check` and `cargo clippy -- -D warnings`.

## Adding a folder

Every folder should have a `README.md` explaining what it's for — this is
non-negotiable for this project, since being understandable to beginner
contributors is a stated goal. Copy the tone of a neighboring README if
you're unsure what to write.

## Pull requests

- **Target `develop`**, not `main` — GitHub may pre-fill `main` as the
  base branch; change it before requesting review. A CI check
  (`pr-target-branch.yml`) fails PRs opened directly against `main`.
  `main` only moves via a `develop` → `main` release merge.
- Keep PRs scoped to one thing — a new feature, one bug fix, or a docs
  change, not a mix.
- Link the issue it addresses, if any.
- Describe what you changed and why, not just what.

## Code of Conduct

This project follows the [Contributor Covenant](./CODE_OF_CONDUCT.md).
