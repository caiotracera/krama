# AGENTS.md (docs site)

Adds to the root `AGENTS.md`. The site is Next.js with Fumadocs, exported as static files to `out/`. The reasons are in `docs/decisions/0006-nextjs-and-fumadocs-for-the-docs.md`. Fumadocs changes often, so check <https://fumadocs.dev/llms.txt> instead of relying on memory.

- It is not a workspace. Run the root install, then `pnpm install:docs`. `package.json` links the `@kramaui/*` packages, and `styled-components` to the copy that `packages/yoga` uses, so that there is only one.
- A page is an `.mdx` file in `content/` with a `title` and a `description`, listed in the `meta.json` of its folder. The file path is the address, so when you move a page, add a redirect to `vercel.json`, with a slash at the end of both addresses.
- Import the library only in `components/live-example/library.jsx`. Another import would load it on the server, where it fails, or typecheck its source.
- Check a change with `pnpm build:docs`, then `pnpm check:docs`. The second one opens every built page in Google Chrome (or in `CHROME_PATH`) and fails on an example that throws, a console error, an empty table or a broken internal link. Add addresses to check only those: `pnpm check:docs /components/tag`.
- Vercel deploys the site, as set in `vercel.json`: `main` to production, and a preview for each pull request that changes what `.github/scripts/changes.sh` counts as `docs`.

## In a page

- ` ```jsx live ` is an editable example made of one JSX element. ` ```jsx live noInline ` is code that calls `render()`, for examples with state. Everything the library exports is in scope, icons included. Use plain ` ```jsx ` for native code, which cannot run here.
- `<PropsTable component="Button.Icon" platform="web" />` is read from the `propTypes`, default values and prop comments of the component, so fix wrong props there. The build fails when the component does not exist. After you change a component, restart the dev server to see the new table.
- `<TokenTable token="spacing" />` lists the values of a token, `<Gallery name="UIIcons" />` shows every icon or illustration, and `<ThemeInspector />` shows the theme. They read the packages, so there is nothing to update by hand.
- The names in scope cannot be declared again in an example: call a local list `Items`, not `List`.
- `<Platforms>` holds a `<Platform name="Web">` and a `<Platform name="Native">`. Start each one with a `## Web` or `## Native` heading. It is hidden on the page, because the tab shows it, and used in the table of contents, the search and the markdown copy.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
