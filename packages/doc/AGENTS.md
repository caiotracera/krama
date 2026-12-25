# AGENTS.md (docs site)

Adds to the root `AGENTS.md`. The site is Gatsby 2 with MDX 1, and `packages/docs` will replace it, so keep changes to its setup small.

- A page is an `.mdx` file in `content/` with a `title`. Files without front matter, such as `chips-web.mdx`, are fragments imported by a page.
- Component pages need `metaDescription`, a `<Tab>` for each platform they support, and a `<PropsTable component="..." platform="web|native" />`. The table is read from the component's `propTypes`, `defaultProps` and prop comments, so fix wrong props there.
- After `gatsby build`, `scripts/generate-llms.js` writes `llms.txt`, `llms-full.txt` and a markdown copy of each page to `public/`. It fails when a `PropsTable` names a component that does not exist. Run it alone with `yarn --cwd packages/doc build:llms`.
- In MDX 1 an `import` or `export` block ends at the first blank line, and a line inside a paragraph must not start with a JSX tag.
- `content/` is not linted. Build the site to check it: `npm rebuild sharp` once, then `yarn build:doc`.
