<p align="center">
  <img src="packages/doc/src/images/krama-banner.png" alt="Krama" />
</p>

# Krama design system

Krama is a Web-first revival of the MIT-licensed Yoga design system by Gympass, with a planned gradual migration to Tailwind CSS, TypeScript, and modern React tooling before revisiting mobile (React Native).

> Project status: phase 2 of 4. The packages are named `@kramaui/*` and are not published to npm yet, so `yarn add @kramaui/react` does not work for now.

## Packages

| Package                                            | What it is                                   |
| -------------------------------------------------- | -------------------------------------------- |
| [`@kramaui/react`](packages/yoga)                  | Component library for React and React Native |
| [`@kramaui/tokens`](packages/tokens)               | Design tokens: colors, spacing, fonts        |
| [`@kramaui/system`](packages/system)               | Style props built on the tokens              |
| [`@kramaui/icons`](packages/icons)                 | Icons                                        |
| [`@kramaui/illustrations`](packages/illustrations) | Illustrations                                |
| [`@kramaui/helpers`](packages/helpers)             | Media query and matcher helpers              |
| [`@kramaui/common`](packages/common)               | Small utilities shared by the other packages |
| [`@kramaui/doc`](packages/doc)                     | Documentation site (private)                 |
| [`@kramaui/labnative`](packages/labnative)         | React Native playground app (private)        |

## Web-first roadmap

Work is tracked in [GitHub milestones](https://github.com/caiotracera/yoga/milestones) across four phases:

1. **Phase 1: stabilize vital signs (done).** Legacy company tooling and polyfills are gone, builds and Jest are reliable, `yarn typecheck` passes, and the Node, Yarn and Prettier setup is standardized.
2. **Phase 2: Web DX, CI, and Krama identity (in progress).** The packages, documentation and default `Header` logo are now Krama, `yarn verify` runs the main checks locally, and CI runs only the checks and builds a change needs. The documentation build also writes `llms.txt` and a markdown copy of each page. Still ahead: package entry points that resolve to the build output instead of `src` ([#25](https://github.com/caiotracera/yoga/issues/25)), and Web workflows that do not depend on the native packages ([#26](https://github.com/caiotracera/yoga/issues/26)).
3. **Phase 3: modern Web stack and Tailwind CSS migration (planned).** Replace the legacy Gatsby documentation site, introduce Tailwind CSS and modern primitives, and migrate Web components incrementally to Tailwind CSS and TypeScript.
4. **Phase 4: React 19, publishing, and mobile revival (planned).** Upgrade to React 19, rebuild release automation and publish `@kramaui/*` to npm, and revisit the React Native components and playground once the Web library is healthy.

## Local development

See [CONTRIBUTING.md](CONTRIBUTING.md) for prerequisites (Node.js pinned in [`.nvmrc`](.nvmrc), Corepack/Yarn) and first-time setup instructions. [AGENTS.md](AGENTS.md) has the repo conventions, for people and coding agents, and [docs/decisions](docs/decisions) explains the choices behind the fork, the styling engine and the tooling.

Common root commands:

| Command                | Description                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `yarn verify`          | Run lint, typecheck, and the tests related to your changes. Run it before a PR     |
| `yarn dev:web`         | Start the local documentation site (`packages/doc`)                                |
| `yarn new MyComponent` | Scaffold a new component                                                           |
| `yarn lint:all`        | Run ESLint across all packages, TypeScript included                                |
| `yarn typecheck`       | Run `tsc --noEmit`                                                                 |
| `yarn test <path>`     | Run the tests in one path, or the full Jest suite without a path                   |
| `yarn test:web`        | Run Web component tests                                                            |
| `yarn test:native`     | Run React Native component tests                                                   |
| `yarn test:system`     | Run `packages/system` tests                                                        |
| `yarn test:helpers`    | Run `packages/helpers` tests                                                       |
| `yarn test:coverage`   | Run Jest in CI mode with coverage                                                  |
| `yarn build:packages`  | Build all library packages (skips `packages/doc`)                                  |
| `yarn build`           | Build all workspace packages in parallel, including `packages/doc`                 |
| `yarn clean`           | Remove nested `node_modules`, `.nx`, `packages/*/dist`, and the local Gatsby cache |

## Contributing and issues

- Read [CONTRIBUTING.md](CONTRIBUTING.md) for full local setup, testing, and pull request steps.
- Track active work or report bugs in [GitHub issues](https://github.com/caiotracera/yoga/issues).

## License

Licensed under the [MIT License](LICENSE).
