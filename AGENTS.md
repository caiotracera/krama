# AGENTS.md

Yoga is a React and React Native design system, a Yarn v1 + Lerna + Nx monorepo. Active work targets the Web library; native packages stay in the repo but their modernization is deferred. Everything in docs, code comments, issues and commits is English.

## Repo map

All packages live in `packages/` and are published under the `@gympass/*` names.

- `yoga` (`@gympass/yoga`): the component library. Depends on `common`, `helpers`, `illustrations`, `system`, `tokens`.
- `tokens` (`@gympass/yoga-tokens`): design tokens (colors, spacing, fonts). Depends on `common`. Components read them through the theme in `packages/yoga/src/Theme`.
- `system` (`@gympass/yoga-system`): styled-system style props. `helpers`: media and matcher helpers. `common`: small shared utilities.
- `icons`, `illustrations`: SVG files in `src/svg`, exported through `ui.ts` and `flags.ts` (icons) or `index.ts` (illustrations). Add an `.svg` and its export line, do not hand-write components.
- `doc` (`@gympass/yoga-doc`): Gatsby 2 documentation site. Content is MDX in `packages/doc/content`.
- `labnative`: React Native playground app, one page per component in `packages/labnative/pages`.

## Setup

Node comes from `.nvmrc`. Yarn is v1 and resolves through Corepack (`packageManager` in `package.json`).

```bash
corepack enable
yarn --ignore-scripts
```

## Commands

Run from the repo root.

```bash
yarn verify                                  # definition of done, see below
yarn lint:all                                # ESLint over packages (js, jsx only)
yarn typecheck                               # tsc --noEmit
yarn test packages/yoga/src/Tag              # tests for one path
yarn build:tokens                            # build one package (build:yoga, build:system, ...)
yarn new MyComponent                         # scaffold a component, see "Adding a component"
yarn dev:web                                 # Gatsby dev server for the docs
```

`yarn test` builds the workspace packages first (`pretest`), so the first run is slow. Run a path or a small set tied to your change, never the whole suite locally. CI runs the full suite.

## Definition of done

`yarn verify` exits 0. It runs lint, typecheck, and the tests related to files changed since `origin/master`. Any lint, type or test error makes it exit non-zero.

Known gap: lint skips `.ts` and `.tsx` files, so type errors are caught by `typecheck` but style errors in TypeScript are not.

## Conventions the linter does not enforce

- Web/native split. A component folder has `index.js` (web) and `index.native.js` (native) entry points, plus `web/` and `native/` folders with the implementation and a test each. Never import across the split.
- Each component has a `<Name>.theme.js` beside its folder entry and must be registered in `packages/yoga/src/Theme/theme/componentThemes.js`.
- Components are exported from `packages/yoga/src/index.ts` (web) and `index.native.js` (native).
- Tests use Testing Library and snapshots. Update snapshots only when the visual change is intended.
- Prettier: single quotes, trailing commas, no parens on single-arg arrows. Do not reformat unrelated code.
- Commits follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`). Branch from `master`.
- Prefer small, well-named files and explicit exports. No mass refactors inside a feature change.

## Adding a component

Use the `add-component` skill in `.claude/skills/add-component/SKILL.md`. It documents what `yarn new` generates and the steps it leaves manual.

## Boundaries

- Never edit build output (`dist/`, `.nx/`, `coverage/`) by hand. Rebuild instead.
- Never hand-edit `yarn.lock`. Change `package.json` and run `yarn --ignore-scripts`.
- Do not add dependencies for a few lines of code.
- Do not touch `.env*` files.
