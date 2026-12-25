# 0001: Continue as an independent, Web-first fork

Status: accepted

## Context

This repository started as `gympass/yoga`, an MIT-licensed design system for React and React Native. Its release pipeline, ownership rules and publishing credentials belonged to the original company, and so did the `@gympass` npm scope.

## Decision

- Develop here independently, with no plan to merge back into the original repository. The company-specific configuration and release pipeline were removed in #1.
- Publish under our own scope, `@kramaui/*` (#19).
- Name the repository `krama`, after the brand, and its default branch `main` (#37). GitHub redirects the old addresses.
- Stabilize the Web library first. The native packages stay in the repository, but their modernization waits until the Web library is healthy.
- Keep the original copyright notice in `LICENSE`, as the MIT license requires.

## Consequences

- Folder names such as `packages/yoga`, package versions and changelog history keep their original form, so history stays easy to follow.
- Web changes must not break the native entry points, even though native gets no new work for now.
- There is no release automation yet. It has to be rebuilt before the first publish.
