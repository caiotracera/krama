# AGENTS.md

Krama is a React and React Native design system, a Yarn v1 + Lerna + Nx monorepo. Active work targets the Web library; native packages stay in the repo but their modernization is deferred. Everything in docs, code comments, issues and commits is English.

## Repo map

All packages live in `packages/` and are published under the `@kramaui/*` names.

- `yoga` (`@kramaui/react`): the component library. Depends on `common`, `helpers`, `illustrations`, `system`, `tokens`.
- `tokens` (`@kramaui/tokens`): design tokens (colors, spacing, fonts). Depends on `common`. Web components that moved to Tailwind CSS read them from `theme.css`, the others through the theme in `packages/yoga/src/Theme`. Change a value in both places: a test compares them.
- `system` (`@kramaui/system`): styled-system style props. `helpers`: media and matcher helpers. `common`: small shared utilities.
- `icons`, `illustrations`: SVG files in `src/svg`, exported through `ui.ts` and `flags.ts` (icons) or `index.ts` (illustrations). Add an `.svg` and its export line, do not hand-write components.
- `doc` (`@kramaui/doc`): Gatsby 2 documentation site. Content is MDX in `packages/doc/content`. See `packages/doc/AGENTS.md`.
- `docs` (`@kramaui/docs`): the Next.js and Fumadocs site that will replace `doc`. It has Getting started and Button so far. Like `labnative`, it is not a workspace. See `packages/docs/AGENTS.md`.
- `labnative`: React Native playground app, one page per component in `packages/labnative/pages`. It is not a workspace: it has its own `yarn.lock` and holds every native dependency, including those of the native tests.

The reasons behind the fork, the styling engine and the tooling are in `docs/decisions/`. Read them before you replace any of those.

## Setup

Node comes from `.nvmrc`. Yarn is v1 and resolves through Corepack (`packageManager` in `package.json`).

```bash
corepack enable
yarn --ignore-scripts
```

Run `yarn lefthook install` once per clone to turn on the pre-commit hook in `lefthook.yml`. It runs Biome on the staged files and adds its fixes to the commit.

The install above is all that Web work needs to lint, test and build, native files included. To run the native tests or labnative, also run `yarn install:native`. Without it, `yarn test` and `yarn verify` skip the native tests and say so, so run it before you change native or shared code.

## Commands

Run from the repo root.

```bash
yarn verify                                  # definition of done, see below
yarn lint:all                                # Biome over the repo: lint and format
yarn lint:fix                                # apply the safe Biome fixes and format
yarn typecheck                               # tsc --noEmit
yarn typecheck:dist                          # typecheck the built types, after build:packages
yarn test packages/yoga/src/Tag              # tests for one path
yarn install:native                          # install the native dependencies (optional)
yarn test:native packages/yoga/src/Tag       # native tests, need install:native
yarn test:visual                             # compare the Web components with saved images, needs Docker
yarn build:tokens                            # build one package (build:yoga, build:system, ...)
yarn pack:packages                           # build and pack what npm would get, into .packs/
yarn audit:packages                          # security audit of what the published packages install
yarn new MyComponent                         # scaffold a component, see "Adding a component"
yarn dev:web                                 # Gatsby dev server for the docs
yarn install:docs                            # install the dependencies of the new docs site
yarn dev:docs                                # Next.js dev server for the new docs site
yarn build:docs                              # typecheck and build the new docs site
```

`yarn test` builds the workspace packages first (`pretest`), so the first run is slow. Run a path or a small set tied to your change, never the whole suite locally. CI runs the full suite.

## Definition of done

`yarn verify` exits 0. It runs lint, typecheck, and the tests related to files changed since `origin/main`. Any lint, type or test error makes it exit non-zero.

CI runs the same lint and typecheck, the full Web test suite, the native tests when native or shared code changes, the visual tests when Web or shared code changes, and the builds your files affect. The `changes`, `checks`, `visual`, `build_packages` and `build_docs` jobs must pass to merge. Update the branch rule when you add or rename a job.

## Conventions the linter does not enforce

- Web/native split. A component folder has `index.ts` or `index.js` (web) and `index.native.js` (native) entry points, plus `web/` and `native/` folders with the implementation and a test each. Never import across the split.
- Web components are moving from styled-components to Tailwind CSS and TypeScript. Follow `packages/yoga/src/Tag/web`, and read `docs/decisions/0007-tailwind-css-for-web-components.md` first. Classes have a prefix (`krama:p-small`), only tokens are available, and `packages/yoga/styles.css` is the source of the published stylesheet.
- Each native component, and each web component that has not moved, has a `<Name>.theme.js` beside its folder entry and must be registered in `packages/yoga/src/Theme/theme/componentThemes.js`.
- The public types of a web component in JavaScript are written by hand in `index.d.ts`, beside its `index.js`, because TypeScript cannot infer them from `propTypes`. Change both together: `packages/yoga/src/types.test.jsx` compares them. Usage examples are in `packages/yoga/type-tests`.
- Components are exported from `packages/yoga/src/index.ts` (web) and `index.native.js` (native).
- Tests use Testing Library and snapshots. Update snapshots only when the visual change is intended.
- `packages/yoga/visual` has an example, images and the known axe problems of each web component. If you change how a component looks or add one, follow its `README.md` to update them, and commit only the images that you meant to change.
- Do not reformat unrelated code.
- Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`). Branch from `main`.
- Prefer small, well-named files and explicit exports. No mass refactors inside a feature change.

## Adding a component

Use the `add-component` skill in `.claude/skills/add-component/SKILL.md`. It documents what `yarn new` generates and the steps it leaves manual.

## Package entry points

In the workspace, `main` and `types` point to `src`, so the docs, Jest and labnative work without a build. Packages are published from `dist`: `scripts/prepare-publish.js` runs as `prepack` and writes a `dist/package.json` with the built CommonJS, ES module, types and React Native entries. Lerna reads `publishConfig.directory`, but npm does not, so `npm publish` and `npm pack` fail on purpose in a package folder.

## Boundaries

- Never edit build output (`dist/`, `.nx/`, `coverage/`) by hand. Rebuild instead.
- Never hand-edit `yarn.lock`. Change `package.json` and run `yarn --ignore-scripts`. For `packages/labnative` and `packages/docs`, add `--cwd` with the folder.
- Renovate updates the dependencies weekly, as set in `renovate.json`. It leaves out `packages/doc` and `packages/labnative`, and major versions wait for approval in its Dependency Dashboard issue.
- Do not add dependencies for a few lines of code.
- Native-only dependencies go in `packages/labnative/package.json`. If published code of a package imports one, also list it there as an optional peer dependency.
- Do not touch `.env*` files.
