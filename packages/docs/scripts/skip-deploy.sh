#!/usr/bin/env bash
# Vercel runs this before a build: 0 skips the deployment, 1 goes on with it.
# A pull request gets a preview when it changes the library or the docs, by the
# same rules that CI uses to build the docs. If in doubt, deploy.
set -uo pipefail

[ "${VERCEL_ENV:-}" = preview ] || exit 1

cd "$(git rev-parse --show-toplevel)" || exit 1

# The clone of Vercel is shallow and has only the branch.
repository="https://github.com/$VERCEL_GIT_REPO_OWNER/$VERCEL_GIT_REPO_SLUG.git"
git fetch --quiet --depth=500 "$repository" "$VERCEL_GIT_COMMIT_SHA" || exit 1
git fetch --quiet --depth=500 "$repository" main || exit 1
base=$(git merge-base FETCH_HEAD HEAD) || exit 1

changes=$(.github/scripts/changes.sh "$base") || exit 1
echo "$changes"
! grep -q '^docs=true$' <<< "$changes" || exit 1
