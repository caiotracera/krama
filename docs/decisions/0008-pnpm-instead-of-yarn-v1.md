# 0008: Replace Yarn v1 with pnpm

Status: accepted. Supersedes the Yarn part of [0003](0003-yarn-v1-lerna-nx.md), the Yarn settings and the way Metro finds the library in [0004](0004-native-dependencies-outside-the-workspaces.md), and the Yarn settings and the plan to move the site into the workspaces in [0006](0006-nextjs-and-fumadocs-for-the-docs.md).

## Context

Yarn v1 no longer gets new features. It also hoists every dependency, so a package can import what it does not declare. Nx orders builds and invalidates its cache from the declared dependencies, and a published package with an undeclared import breaks the install of whoever uses it.

Yarn 4 would be a smaller step, but undeclared imports would still go unnoticed with its flat `node_modules`.

## Decision

- Use pnpm, pinned through `packageManager` and Corepack. Lerna and Nx stay.
- Set `pmOnFail: ignore`. When pnpm manages its own version, it adds a second YAML document to the lockfile, which Nx 22 cannot read.
- Set `autoInstallPeers: false`, so a Web install does not include React Native.
- Keep plain ranges between workspace packages and set `linkWorkspacePackages: true`. The `workspace:` protocol would need new code in `scripts/prepare-publish.js` and would break `scripts/audit-packages.js`, which installs the same ranges with npm.
- Set `publishConfig.linkDirectory: false`, so packages resolve to `src` and not to `dist`.
- Name the dependencies whose install scripts were reviewed in `allowBuilds`. None is needed. This replaces `--ignore-scripts`.
- Keep `packages/docs` and `packages/labnative` outside the workspace, each with its own `pnpm-workspace.yaml` and lockfile. `docs` links the library with `link:` dependencies, and `styled-components` to the copy that `packages/yoga` uses, because two copies would split the theme context.
- Do not move `docs` into the workspace, as 0006 had planned. In a trial its typecheck failed, `styled-components` was installed twice, some of its versions changed, and the root install grew from 444 MB to 909 MB.
- Set `nodeLinker: hoisted` in `labnative`, because Gradle, CocoaPods and Metro expect a flat `node_modules`.

## Consequences

- The root `node_modules` has no `@kramaui/*` packages. Metro finds them by name through the `watchFolders` in `packages/labnative/metro.config.js`, so list a new package there if native code uses it. The root install still comes first, because it installs what those packages depend on.
- A new workspace package goes in `pnpm-workspace.yaml`. A dependency with an install script needs an `allowBuilds` entry, or the install fails.
- Root dev dependencies still resolve from every package, because Node looks in parent folders. The Biome rule `noUndeclaredDependencies` covers that in `src`.
- Jest finds some Babel plugins and `styled-components` through the `NODE_PATH` that pnpm sets for its binaries, so run it through `pnpm`.
- Only Corepack and CI enforce the pinned pnpm version.
- A range that stops matching a workspace package resolves from the registry instead. It shows in the diff of the lockfile.
