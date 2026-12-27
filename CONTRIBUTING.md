# Contributing to Krama

This guide covers local environment setup, verification commands, and the pull request workflow for [`caiotracera/krama`](https://github.com/caiotracera/krama).

Active work prioritizes Web stabilization and modernization. Mobile/React Native packages remain in the monorepo, but mobile modernization is deferred until the Web library is healthy.

## Before you start

- Check open [issues](https://github.com/caiotracera/krama/issues) before starting work or reporting a bug.
- Open an issue first for larger changes so scope and direction are aligned.
- Keep pull requests focused and include test updates for behavior changes.

## Local setup

### 1. Clone the repository

Clone the repository directly (or fork it first if you do not have push access, then clone your fork):

```bash
git clone git@github.com:caiotracera/krama.git
cd krama
```

### 2. Node.js

Use the Node.js version pinned in [`.nvmrc`](.nvmrc). With [NVM](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
node -v
```

### 3. pnpm and dependencies

The root [`package.json`](package.json) declares `packageManager` so Corepack resolves the pinned pnpm version automatically. Enable Corepack, verify pnpm resolves, and install dependencies:

```bash
corepack enable
pnpm -v
pnpm install
```

> If you manage Node.js with `asdf`, run `asdf reshim nodejs` after `corepack enable` so the `pnpm` shim picks up the Node version pinned in [`.nvmrc`](.nvmrc).

pnpm does not run third-party install scripts unless `allowBuilds` in [`pnpm-workspace.yaml`](pnpm-workspace.yaml) allows them.

The React Native dependencies are not included, because Web work does not need them. To run the native tests or the `packages/labnative` app, install them too:

```bash
pnpm install:native
```

### 4. Git hooks

Turn on the git hooks once per clone. The install does not do it, because the install script of Lefthook is not allowed:

```bash
pnpm lefthook install
```

On each commit, [`lefthook.yml`](lefthook.yml) runs Biome on the staged files, adds its fixes to the commit, and stops the commit if an error is left.

### 5. Start the local docs site

The site in `packages/docs` has its own dependencies:

```bash
pnpm install:docs
pnpm dev:web
```

Then open <http://localhost:3000>. Pull requests that change components or documentation also get a preview deployment on Vercel.

## Verification and pull requests

1. Create a descriptive branch from `main` (for example, `fix/jest-dist-ignore` or `docs/update-setup`).
2. Write commit messages following [Conventional Commits](https://www.conventionalcommits.org/) (for example, `feat:`, `fix:`, `chore:`, `docs:`).
3. Verify locally before pushing. `pnpm verify` runs lint, typecheck, and the tests related to your changes. It skips the native tests unless you ran `pnpm install:native`. See [AGENTS.md](AGENTS.md) for the repo map, commands, and conventions.

   ```bash
   pnpm verify
   ```

   If you changed a component or the documentation, also run `pnpm build:docs` and `pnpm check:docs`, which opens every page in Google Chrome.

   If you changed how a Web component looks, also run `pnpm test:visual`, which needs Docker. See [the visual tests](packages/yoga/visual/README.md).

4. Push your branch and open a pull request against `main` on [`caiotracera/krama`](https://github.com/caiotracera/krama/pulls):
   - Fill in the pull request template, and link any related issue (for example, `Closes #2`).
   - Attach screenshots or recordings for visual changes.
   - Wait for GitHub Actions checks to pass before merging.
