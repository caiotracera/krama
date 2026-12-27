# 0006: Build the documentation site with Next.js and Fumadocs

Status: accepted. The Yarn settings and the note on moving into the workspaces are superseded by [0008](0008-pnpm-instead-of-yarn-v1.md).

## Context

The first documentation site, in `packages/doc`, ran on Gatsby 2 and MDX 1. It needed the legacy OpenSSL option, held old versions of `core-js` and `sharp` in the repository, and blocked the update of the package manager and of React.

The Next.js App Router runs on React 19, and Fumadocs requires it. The library is developed and tested on React 18 until phase 4.

## Decision

- Use Next.js, exported as static files, with Fumadocs for the layout, navigation, search, MDX and `llms.txt`. The site was built with Getting started and the Button pages before this was settled.
- Deploy it with the Git integration of Vercel: `main` to production, and a preview for each pull request that changes components or documentation.
- Build it in `packages/docs`. It stayed beside the Gatsby site until every page had moved, at the same addresses.
- Keep `packages/docs` out of the workspaces, with its own `yarn.lock`. As a workspace, Yarn v1 would hoist packages that need React 19 next to the React 18 of the root, and the root `resolutions` would apply to them.
- Run the live examples only in the browser, from the source of the library. The library needs `document` when it renders.
- Render the examples with the v3 theme, the one that stays after the Tailwind CSS migration.
- Open every built page in a browser in CI. The build does not run the live examples, so it cannot tell that one throws, and it does not check links.
- Turn `<PropsTable>` into a markdown table when the page compiles, so that the page, the search and the markdown copy have the same content.

## Consequences

- Next.js replaces every `react` import with its own copy, also in the library, so the site has one React and the root install does not change.
- `yarn install:docs` installs the site, after the root install: the `@kramaui/*` packages and `styled-components` come from the root `node_modules`.
- The library runs on two React versions: 18 in the tests and 19 in the examples.
- `yarn typecheck` leaves the site out. `yarn build:docs` typechecks it, without the source of the library, whose types are for React 18.
- Move `packages/docs` into the workspaces when pnpm replaces Yarn, because pnpm keeps the dependencies of each package apart.
