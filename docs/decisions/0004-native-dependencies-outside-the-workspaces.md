# 0004: Keep the native dependencies outside the workspaces

Status: accepted. The Yarn settings, and how Metro finds `@kramaui/react`, are superseded by [0008](0008-pnpm-instead-of-yarn-v1.md).

## Context

`packages/labnative` was a regular workspace, so everyone installed React Native, React Navigation and their tooling, about half of the installed size, while active work targets the Web. Yarn v1 cannot skip one workspace during an install.

## Decision

- `packages/labnative` is not a workspace. It has its own `yarn.lock` and is installed on demand with `yarn install:native`.
- It holds every native dependency of the repository, including the ones that the native code and tests of `packages/yoga` use. Jest and Metro look for them there.
- The packages list their native dependencies as optional peer dependencies, so a Web project does not install them.
- CI runs the Web checks without the native dependencies. It then installs them and runs the native tests when native or shared code changes.

## Consequences

- The root `package.json` lists the workspaces by name. Add a new package there.
- Lerna and Nx do not see `labnative`. Its root scripts call `yarn --cwd packages/labnative`.
- `labnative` does not declare `@kramaui/react`: Yarn would look for its `@kramaui/*` dependencies on npm. Metro finds it in the root `node_modules`, so the root install is always needed first.
- Without the native install, `yarn test` skips the native tests with a warning, and `yarn test:native` fails.
- React Native projects have to install the native peer dependencies themselves.
- `yarn typecheck` covers the native source files but not the native tests, which import native packages.
