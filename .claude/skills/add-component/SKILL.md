---

name: add-component
description: Add a new component to the Krama library (web, native, or both). Use when asked to create, scaffold, or add a component in packages/yoga.
---

# Add a component

1. Pick a PascalCase name that does not exist in `packages/yoga/src`.
2. From the repo root run `yarn new <Name>`. Add `--web` or `--native` to generate one platform only.
3. Review what it created, then finish the manual steps below.

## What `yarn new` generates

- `packages/yoga/src/<Name>/`: `index.js`, `index.native.js`, `<Name>.theme.js`, and `web/` and `native/` folders, each with `<Name>.jsx`, `index.js` and a snapshot test.
- `packages/doc/content/components/components/<name>/`: an `index.mdx` plus web and native doc pages.
- `packages/labnative/pages/<Name>.jsx`: the native playground page.
- Export lines in `packages/yoga/src/index.ts`, `packages/yoga/src/index.native.js` and `packages/labnative/pages/index.js`.

## What stays manual

1. The generated component is an empty styled stub. Implement it and its `propTypes`. The stub reads `components.<name>` from the theme, which does not exist yet and fails lint until you use or remove it.
2. Fill `<Name>.theme.js` and register it in `packages/yoga/src/Theme/theme/componentThemes.js`. Take token values from `@kramaui/tokens`, never hardcode colors or spacing.
3. For a web component, write its public types in `packages/yoga/src/<Name>/index.d.ts`, with the same props as `propTypes`. Reuse the helpers in `packages/yoga/src/shared/types.d.ts`. `packages/yoga/src/types.test.jsx` compares both.
4. Write real tests beside the generated snapshot test. Web uses `@testing-library/react`, native uses `@testing-library/react-native` (`toJSON()`, no `container`).
5. Fill the doc MDX pages with props, defaults, and what is available on web and native. Look at `packages/doc/content/components/components/tag` for the shape.
6. For a web component, add `packages/yoga/visual/examples/<Name>.jsx` and record its images, as `packages/yoga/visual/README.md` explains.
7. If the component is web-only or native-only, delete the other platform's folder, entry file, doc page and export line.

## Verify

Run `yarn verify`. It must exit 0. Then run `yarn test packages/yoga/src/<Name>` and read the snapshot diff before committing it.
