# 0003: Keep Yarn v1, Lerna and Nx together

Status: accepted. The notes on `nohoist` are superseded by [0004](0004-native-dependencies-outside-the-workspaces.md), and the Yarn part by [0008](0008-pnpm-instead-of-yarn-v1.md).

## Context

The three tools look redundant, but each one has a separate job:

- Yarn v1 installs dependencies and links the workspaces. `packages/labnative` relies on its `nohoist` setting to keep the React Native packages in its own `node_modules`.
- Lerna runs scripts across packages (`lerna run build`) and versions each package independently.
- Nx comes with Lerna. It orders the tasks by dependency and caches their output, as configured in `nx.json`.

## Decision

- Keep all three. Pin Yarn through `packageManager` and Corepack.
- Run tasks through the root `yarn` scripts, not through `nx` directly.
- Install with `--ignore-scripts`, so third-party install scripts do not run by default.

## Consequences

- `nohoist` does not exist in newer Yarn versions, so replacing Yarn v1 also means solving how `labnative` is installed.
- Nx orders builds and invalidates its cache from the `dependencies` in each `package.json`. A package that imports another workspace package without declaring it can be built from a stale cache.
- A root file that affects build output must be listed in `sharedGlobals` in `nx.json`, for the same reason.
