# .github

GitHub-specific configuration.

- `workflows/ci.yml` — runs lint, typecheck, test, and build for `apps/web` on every push/PR to `main` and `develop`.
- `workflows/pr-target-branch.yml` — fails a PR opened directly against `main` unless its head branch is `develop` (i.e. it's the develop → main release merge). Contributors should target `develop` — see [`../CONTRIBUTING.md`](../CONTRIBUTING.md).
- `PULL_REQUEST_TEMPLATE.md` — PR description template; reminds contributors to base on `develop`.

`main` also has GitHub branch protection enabled (configured via the API,
not a file in this folder): PRs only (no direct pushes except by repo
admins), both CI checks above must pass, no force-pushes, no branch
deletion, all PR conversations must be resolved. Zero approvals are
required, so a maintainer can merge solo once checks are green.
