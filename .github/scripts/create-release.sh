#!/usr/bin/env bash
# Creates the X.Y.Z tag and GitHub release for the Link SDK version in
# packages/link/package.json, after it has been published to npm.
# Release notes are that version's CHANGELOG.md section plus a Full Changelog
# link; without a section, GitHub's generated notes are used instead.
#
# Runs in GitHub Actions: needs GH_TOKEN (contents: write), GITHUB_SHA,
# GITHUB_SERVER_URL, GITHUB_REPOSITORY and GITHUB_OUTPUT.
# Outputs: tag, created (true/false), url.
set -euo pipefail

SCRIPTS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERSION=$(jq -r .version packages/link/package.json)
echo "tag=$VERSION" >> "$GITHUB_OUTPUT"

if gh release view "$VERSION" > /dev/null 2>&1; then
  echo "::warning::Release $VERSION already exists, skipping."
  echo "created=false" >> "$GITHUB_OUTPUT"
  exit 0
fi

NOTES_FILE=$(mktemp)
trap 'rm -f "$NOTES_FILE"' EXIT

# Without a CHANGELOG entry, fall back to GitHub's generated notes
# rather than failing after the package is already on npm.
if "$SCRIPTS_DIR/release-notes.sh" "$VERSION" > "$NOTES_FILE" 2> /dev/null; then
  # The current Latest release, read before this one is created.
  PREVIOUS=$(gh release view --json tagName -q .tagName 2> /dev/null || true)
  if [[ -n "$PREVIOUS" ]]; then
    printf '\n**Full Changelog**: %s/%s/compare/%s...%s\n' \
      "$GITHUB_SERVER_URL" "$GITHUB_REPOSITORY" "$PREVIOUS" "$VERSION" >> "$NOTES_FILE"
  fi
  NOTES_ARGS=(--notes-file "$NOTES_FILE")
else
  echo "::warning::No CHANGELOG entry for $VERSION, using generated release notes."
  NOTES_ARGS=(--generate-notes)
fi

gh release create "$VERSION" --target "$GITHUB_SHA" --title "$VERSION" "${NOTES_ARGS[@]}" --latest
echo "url=$(gh release view "$VERSION" --json url -q .url)" >> "$GITHUB_OUTPUT"
echo "created=true" >> "$GITHUB_OUTPUT"
