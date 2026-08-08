# .github

GitHub-specific configuration.

- `workflows/ci.yml` — runs lint, typecheck, test, and build for `apps/web` on every push/PR to `main` and `develop`.
- `workflows/pr-target-branch.yml` — fails a PR opened directly against `main` unless its head branch is `develop` (i.e. it's the develop → main release merge). Contributors should target `develop` — see [`../CONTRIBUTING.md`](../CONTRIBUTING.md).
- `PULL_REQUEST_TEMPLATE.md` — PR description template; reminds contributors to base on `develop`.
