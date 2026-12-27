#!/usr/bin/env bash
# Prints which CI jobs the changed files need, as key=value lines.
# Usage: changes.sh [base]. The base defaults to the first parent of HEAD,
# which is the target branch in a pull request's merge commit.
set -euo pipefail

if [ "${GITHUB_EVENT_NAME:-pull_request}" != pull_request ]; then
  printf '%s=true\n' code packages docs native visual
  exit
fi

# Markdown is never built or linted (doc pages are .mdx).
files=$(git diff --name-only --no-renames "${1:-HEAD^1}" HEAD | grep -vE '\.md$|^LICENSE$|^\.github/ISSUE_TEMPLATE/' || true)

# Files that end up in a build: tests and snapshots do not.
built=$(grep -vE '\.test\.[jt]sx?$|/__snapshots__/|^packages/yoga/visual/' <<< "$files" || true)

matches() { grep -qE "$1" <<< "$2" && echo true || echo false; }

config='^(package\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|lerna\.json|nx\.json|tsconfig\.json|babel\.config\.js|\.nvmrc)$|^plugins/|^scripts/(audit-packages|generate-d-ts)\.js$|^\.github/(workflows|actions|scripts)/'
libraries='^packages/(common|helpers|icons|illustrations|system|tokens|yoga)/'

# The native tests cover all library code except the web implementations.
not_web=$(grep -vE '^packages/yoga/(src/(.+/)?web|visual)/' <<< "$files" || true)
native='^jest/|^packages/labnative/(package\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml)$'

# The visual tests cover all library code except the native implementations.
not_native=$(grep -vE '\.test\.[jt]sx?$|/__snapshots__/|/native/|\.native\.[jt]sx?$' <<< "$files" || true)

echo "code=$(matches . "$files")"
echo "packages=$(matches "$config|$libraries" "$built")"
echo "docs=$(matches "$config|$libraries|^packages/docs/" "$built")"
echo "native=$(matches "$config|$libraries|$native" "$not_web")"
echo "visual=$(matches "$config|$libraries" "$not_native")"
