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

### 3. Yarn and dependencies

The root [`package.json`](package.json) declares `packageManager` so Corepack resolves Yarn `1.22.x` automatically. Enable Corepack, verify Yarn resolves, and install dependencies with lifecycle scripts disabled:

```bash
corepack enable
yarn -v
yarn --ignore-scripts
```

> If you manage Node.js with `asdf`, run `asdf reshim nodejs` after `corepack enable` so the `yarn` shim picks up the Node version pinned in [`.nvmrc`](.nvmrc).

Dependencies are installed with `--ignore-scripts` to avoid running third-party lifecycle scripts by default. If you plan to run or build the local Gatsby documentation site (`packages/doc`), rebuild `sharp` afterward so Gatsby can load its native image binary:

```bash
npm rebuild sharp
```

The React Native dependencies are not included, because Web work does not need them. To run the native tests or the `packages/labnative` app, install them too:

```bash
yarn install:native
```

### 4. Git hooks

Turn on the git hooks once per clone. `--ignore-scripts` keeps Lefthook from doing it during the install:

```bash
yarn lefthook install
```

On each commit, [`lefthook.yml`](lefthook.yml) runs Biome on the staged files, adds its fixes to the commit, and stops the commit if an error is left.

### 5. Start the local docs app

```bash
yarn dev:web
```

This starts the Gatsby development server for `packages/doc` and opens it in your browser.

A Next.js site in `packages/docs` will replace it. It has its own dependencies:

```bash
yarn install:docs
yarn dev:docs
```

Then open <http://localhost:3000>. Pull requests that change components or documentation also get a preview deployment on Vercel.

## Verification and pull requests

1. Create a descriptive branch from `main` (for example, `fix/jest-dist-ignore` or `docs/update-setup`).
2. Write commit messages following [Conventional Commits](https://www.conventionalcommits.org/) (for example, `feat:`, `fix:`, `chore:`, `docs:`).
3. Verify locally before pushing. `yarn verify` runs lint, typecheck, and the tests related to your changes. It skips the native tests unless you ran `yarn install:native`. See [AGENTS.md](AGENTS.md) for the repo map, commands, and conventions.

   ```bash
   yarn verify
   ```

   If you changed how a Web component looks, also run `yarn test:visual`, which needs Docker. See [the visual tests](packages/yoga/visual/README.md).

4. Push your branch and open a pull request against `main` on [`caiotracera/krama`](https://github.com/caiotracera/krama/pulls):
   - Fill in the pull request template, and link any related issue (for example, `Closes #2`).
   - Attach screenshots or recordings for visual changes.
   - Wait for GitHub Actions checks to pass before merging.
