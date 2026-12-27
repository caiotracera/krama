<p align="center">
  <img src="docs/brand/krama-banner.png" alt="Krama" />
</p>

# Krama design system

Krama is a Web-first revival of the MIT-licensed Yoga design system by Gympass, with a planned gradual migration to Tailwind CSS, TypeScript, and modern React tooling before revisiting mobile (React Native).

> Project status: phases 1 and 2 of 4 are done, and phase 3 is next. The packages are named `@kramaui/*` and are not published to npm yet, so `pnpm add @kramaui/react` does not work for now.

Documentation: <https://krama-rouge.vercel.app>.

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
| [`@kramaui/docs`](packages/docs)                   | Documentation site (private)                 |
| [`@kramaui/labnative`](packages/labnative)         | React Native playground app (private)        |

## Web-first roadmap

Work is tracked in [GitHub milestones](https://github.com/caiotracera/krama/milestones) across four phases:

1. **Phase 1: stabilize vital signs (done).** Legacy company tooling and polyfills are gone, builds and Jest are reliable, `yarn typecheck` passes, and the Node, Yarn and Prettier setup is standardized.
2. **Phase 2: Web DX, CI, and Krama identity (done).** The packages, documentation and default `Header` logo are now Krama, `pnpm verify` runs the main checks locally, and CI runs only the checks and builds a change needs. Biome replaced ESLint and Prettier, a Lefthook pre-commit hook runs it on staged files, and Renovate and a security audit watch the dependencies. The documentation build also writes `llms.txt` and a markdown copy of each page. Published packages point to their build output, and Web work no longer installs the React Native dependencies.
3. **Phase 3: modern Web stack and Tailwind CSS migration (next).** The documentation site now runs on Next.js instead of Gatsby, and the repository uses pnpm. Introduce Tailwind CSS and [Base UI](https://base-ui.com), and migrate Web components incrementally to Tailwind CSS and TypeScript. The order of the work is in [#68](https://github.com/caiotracera/krama/issues/68).
4. **Phase 4: React 19, publishing, and mobile revival (planned).** Upgrade to React 19, rebuild release automation and publish `@kramaui/*` to npm, and revisit the React Native components and playground once the Web library is healthy.

## Local development

See [CONTRIBUTING.md](CONTRIBUTING.md) for prerequisites (Node.js pinned in [`.nvmrc`](.nvmrc), Corepack/pnpm) and first-time setup instructions. [AGENTS.md](AGENTS.md) has the repo conventions, for people and coding agents, and [docs/decisions](docs/decisions) explains the choices behind the fork, the styling engine and the tooling.

Common root commands:

| Command                | Description                                                                     |
| ---------------------- | ------------------------------------------------------------------------------- |
| `pnpm verify`          | Run lint, typecheck, and the tests related to your changes. Run it before a PR  |
| `pnpm install:docs`    | Install the dependencies of the documentation site                              |
| `pnpm dev:web`         | Start the local documentation site (`packages/docs`). Needs `pnpm install:docs` |
| `pnpm build:docs`      | Typecheck and build the documentation site                                      |
| `pnpm check:docs`      | Check the links and live examples of the built documentation site               |
| `pnpm new MyComponent` | Scaffold a new component                                                        |
| `pnpm lint:all`        | Lint and check the format of the repo with Biome                                |
| `pnpm typecheck`       | Run `tsc --noEmit`                                                              |
| `pnpm test <path>`     | Run the tests in one path, or all of them without a path                        |
| `pnpm test:web`        | Run Web component tests                                                         |
| `pnpm install:native`  | Install the React Native dependencies, which Web work does not need             |
| `pnpm test:native`     | Run React Native component tests. Needs `pnpm install:native`                   |
| `pnpm test:system`     | Run `packages/system` tests                                                     |
| `pnpm test:helpers`    | Run `packages/helpers` tests                                                    |
| `pnpm test:coverage`   | Run Jest in CI mode with coverage                                               |
| `pnpm build:packages`  | Build all library packages                                                      |
| `pnpm build`           | Build all library packages in parallel                                          |
| `pnpm clean`           | Remove nested `node_modules`, `.nx`, `packages/*/dist`, and the built docs site |

## Contributing and issues

- Read [CONTRIBUTING.md](CONTRIBUTING.md) for full local setup, testing, and pull request steps.
- Track active work or report bugs in [GitHub issues](https://github.com/caiotracera/krama/issues).

## License

Licensed under the [MIT License](LICENSE).
