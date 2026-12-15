# Releasing the Link SDK

This guide walks through releasing `@meshconnect/web-link-sdk` (`packages/link`). Most of it is automated, so a release is usually a small PR and one button.

## The short version

1. Open a PR that bumps the version and adds a CHANGELOG entry.
2. Merge it.
3. Run the **B2B Web SDK - Test & Deploy Link** workflow from `main`.

The workflow publishes to npm, creates the tag and GitHub release, and posts in Slack.

## 1. Prepare the release PR

A release PR changes two files:

- `packages/link/package.json`: the new `version`.
- `packages/link/CHANGELOG.md`: a section for that version.

The easiest way is to ask Claude Code to run the `bump-version` skill ("bump the version"). It looks at what changed since the last release, suggests the version, and writes the entry. You can also do it by hand.

### Choosing the version

We follow [Semantic Versioning](https://semver.org/):

- **Patch** (3.18.0 → 3.18.1): bug fixes, security fixes, dependency updates with no new behavior.
- **Minor** (3.18.0 → 3.19.0): new features, events, options or wallet support that don't break anything.
- **Major** (3.18.0 → 4.0.0): changes that require integrators to update their code.

When in doubt, ask in the PR.

### Writing the CHANGELOG entry

The changelog follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Keep it short and written for people who use the SDK:

```markdown
## [3.19.0] - 2026-12-15

### Added

- Xverse Bitcoin wallet works when Link runs in an iframe.
```

- Use only the groups you need: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.
- One sentence per change: what integrators get, or what they need to do.
- Leave out PR numbers, ticket IDs and implementation details.
- Mark breaking changes with `**Breaking:**`.
- Update the compare links at the bottom of the file.

The PR check fails if the version in `package.json` has no CHANGELOG section, so a missing entry is caught before merge.

## 2. Merge

Review and merge as usual. Merging doesn't publish anything on its own.

## 3. Deploy

1. Open **Actions → B2B Web SDK - Test & Deploy Link**.
2. Click **Run workflow** and choose `main`.
3. Approve the `production-npm` deployment when asked.

The workflow then:

1. Runs typecheck, lint and tests.
2. Publishes the package to npm.
3. Creates the `X.Y.Z` tag and GitHub release, using the CHANGELOG section as the release notes, with a "Full Changelog" link.
4. Posts the release in Slack.

When it finishes, the new version is on [npm](https://www.npmjs.com/package/@meshconnect/web-link-sdk) and on [GitHub Releases](https://github.com/FrontFin/mesh-web-sdk/releases).

## If something goes wrong

Nothing here is urgent. The published package works even if a later step fails.

- **Tests fail:** nothing was published. Fix it in a new PR and run the workflow again.
- **The release step fails after npm publish:** use **Re-run failed jobs**, not "Re-run all jobs". Running everything again tries to publish the same version to npm, which npm refuses.
- **The release already exists:** the workflow notices, skips creating it, and doesn't post in Slack again.
- **The CHANGELOG entry is missing at deploy time:** the release is still created, with GitHub's generated notes. You can edit the release text on GitHub afterwards.
- **Wrong release notes:** edit the release on GitHub, and fix `CHANGELOG.md` in a small PR so both match.

## Other packages

`@meshconnect/node-api` is released with the **B2B Web SDK - Test & Deploy Node-API** workflow. It has no tags, GitHub releases or changelog yet.
