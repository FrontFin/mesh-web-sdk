# Release Web Link SDK

## ✨ With Claude Code (recommended)

1. Run `/bump-version`. It bumps the [web-link-sdk][package-json] version according to [Semantic Versioning][semver] and adds a new entry to [CHANGELOG.md][changelog].
2. Merge into `main`.
3. Run the [Deploy Link workflow][deploy-workflow] from `main` and approve the `production-npm` deployment.
4. Verify the new version appears on [npm][npm] and [GitHub Releases][releases].

## ✍🏼️ Manually

1. Update the [web-link-sdk][package-json] version according to [Semantic Versioning][semver].
2. Add a new entry to [CHANGELOG.md][changelog], following [Keep a Changelog][keep-a-changelog].
3. Merge into `main`.
4. Run the [Deploy Link workflow][deploy-workflow] from `main` and approve the `production-npm` deployment.
5. Verify the new version appears on [npm][npm] and [GitHub Releases][releases].

PRs to `main` check that the version in `package.json` has a CHANGELOG entry, so a missing entry is caught before merge.

The workflow publishes to npm, creates the `X.Y.Z` tag and GitHub release from the CHANGELOG entry, and posts in Slack.

> [!NOTE]
> If the workflow fails after publishing to npm, use **Re-run failed jobs**. Re-running all jobs tries to publish the same version again, which npm refuses.

[semver]: https://semver.org/
[keep-a-changelog]: https://keepachangelog.com/en/1.1.0/
[package-json]: https://github.com/FrontFin/mesh-web-sdk/blob/main/packages/link/package.json
[changelog]: https://github.com/FrontFin/mesh-web-sdk/blob/main/packages/link/CHANGELOG.md
[deploy-workflow]: https://github.com/FrontFin/mesh-web-sdk/actions/workflows/mesh.b2b.deploy.link.yml
[npm]: https://www.npmjs.com/package/@meshconnect/web-link-sdk
[releases]: https://github.com/FrontFin/mesh-web-sdk/releases
