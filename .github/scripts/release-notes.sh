#!/usr/bin/env bash
# Prints the CHANGELOG.md section for a version (without its heading).
# Fails if the section is missing or empty, so a release never ships without notes.
# Usage: release-notes.sh <version> [changelog]
set -euo pipefail

VERSION="${1:?usage: release-notes.sh <version> [changelog]}"
CHANGELOG="${2:-packages/link/CHANGELOG.md}"

NOTES=$(awk -v heading="## [$VERSION]" '
  index($0, heading) == 1 { found = 1; next }
  found && (/^## \[/ || /^\[[^]]+\]: /) { exit }
  found { print }
' "$CHANGELOG")

if [[ -z "${NOTES//[[:space:]]/}" ]]; then
  echo "::error file=$CHANGELOG::No '## [$VERSION]' section in $CHANGELOG. Run the bump-version skill." >&2
  exit 1
fi

# Trim leading and trailing blank lines.
printf '%s\n' "$NOTES" | sed -e '/./,$!d' | sed -e ':a' -e '/^\n*$/{$d;N;ba' -e '}'
