---
name: bump-version
description: Bump the @meshconnect/web-link-sdk version and add its CHANGELOG.md entry (Keep a Changelog 1.1.0). Use when the user says "bump version", "release X.Y.Z", "prepare a release", or a change needs a new SDK version.
---

# Bump the Link SDK version

Prepares a release of `@meshconnect/web-link-sdk` (`packages/link`). It changes two files:

- `packages/link/package.json`: `version`
- `packages/link/CHANGELOG.md`: a new version section

Publishing, the git tag and the GitHub release are not done here. After the PR merges, someone runs the **B2B Web SDK - Test & Deploy Link** workflow. It publishes to npm, then creates the `X.Y.Z` tag and the GitHub release, using this version's CHANGELOG section as the release notes.

## Steps

1. **Find the changes.** Fetch first (`git fetch --tags origin main`), then take the last release tag (`git tag --sort=-v:refname | head -1`) and list what changed since then in `packages/link`, plus the current diff:
   `git log --oneline <tag>..HEAD -- packages/link` and `git diff origin/main -- packages/link`.
   Also include anything listed under `## [Unreleased]` in the CHANGELOG.

2. **Pick the bump** (semver; the user can override):

   - **major**: a breaking change to the public API (`createLink`, `LinkOptions`, events, exported types) or a required integrator change.
   - **minor**: a new feature, event, option, or wallet support, backward compatible.
   - **patch**: a bug fix, a dependency bump with no new behavior, or a security fix.

3. **Set the version** in `packages/link/package.json`. Do not touch other packages. Run `pnpm install --lockfile-only` only if dependencies changed.

4. **Write the CHANGELOG entry.** Move the `## [Unreleased]` items (if any) into a new section under `## [Unreleased]`, which stays, empty:

   ```markdown
   ## [Unreleased]

   ## [3.19.0] - 2026-12-15

   ### Added

   - Xverse Bitcoin wallet works when Link runs in an iframe.
   ```

   Then update the links at the bottom of the file:

   ```markdown
   [Unreleased]: https://github.com/FrontFin/mesh-web-sdk/compare/3.19.0...HEAD
   [3.19.0]: https://github.com/FrontFin/mesh-web-sdk/compare/3.18.0...3.19.0
   ```

5. **Show the user** the version and the new section before committing. Commit title convention:
   `feat(link): <what changed>, release X.Y.Z [TICKET-ID]` (`fix(link): …` for a patch).

## Changelog rules (keep it short)

Follows https://keepachangelog.com/en/1.1.0/.

- Date is `YYYY-MM-DD` (today).
- Groups, in this order, only the ones that have items: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.
- One line per change, one sentence, written for SDK integrators: what they get or must do. No PR numbers, ticket IDs, authors, file names, or implementation details.
- Dependency bumps go under `Changed` as `` `package` updated from A to B. `` only if they affect integrators. Skip internal tooling, CI, tests and docs.
- A breaking change starts with `**Breaking:**` and says what integrators must change.
- Never edit a released section, except to fix a mistake the user asks about.
