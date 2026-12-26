# 0007: Style the Web components with Tailwind CSS

Status: accepted, supersedes [0002](0002-styled-components-until-tailwind.md)

## Context

Phase 3 of the roadmap moves the Web components from styled-components v4 to Tailwind CSS, one at a time. Tag moved first, and the others follow its pattern. Projects that use Krama may not use Tailwind CSS, or may use it with their own theme, and for a while a page mixes components of both engines.

## Decision

- **Tokens.** `packages/tokens/theme.css` has the tokens of the v3 theme as Tailwind theme variables, written by hand. A test compares it with the JavaScript tokens, which stay because native uses them. The default (Rubik) theme gets no variables. Names are in kebab case. Font sizes are `text-size-*`, because `text-medium` is a color. Breakpoints are left out: they would replace the ones of a project that imports the file. Add them to `packages/yoga/styles.css` when a component needs them. Border widths are the `border` and `border-2` of Tailwind.
- **What gets published.** `@kramaui/react/styles.css`, compiled from `packages/yoga/styles.css`, works in any project. `@kramaui/tokens/theme.css` is for projects that use Tailwind CSS 4 and want the same tokens. Letting each project compile the classes was [the other option](https://github.com/tailwindlabs/tailwindcss/discussions/19398), and it forces everyone to use Tailwind CSS.
- **Conflicts.** Classes and variables have the `krama` prefix: `krama:p-small`, `--krama-spacing-small`. The classes are in the `components.krama` layer, and the stylesheet repeats the layer order of Tailwind. So the classes of a project win over ours, and its reset loses, whatever the import order. There is no Tailwind reset in the stylesheet, so a component sets every property that it needs, such as the margin of a `<p>`.
- **Variants.** [`cva`](https://cva.style), one call for each part of a component. `tailwind-variants` also has slots and merges conflicting classes. The layer already solves the conflicts with the project, and Base UI (#61) gives each part its own element, so its size and frequent major versions are not worth it.
- **Style props.** Only the layout components (Box and Grid) keep the props of `@kramaui/system`, such as `mt` and `bg`. Every component takes `className` and `style`.
- **States.** Use the `data-*` attributes of Base UI as variants: `krama:data-open:bg-vibin`.
- **TypeScript.** A migrated component is a `.tsx` file. Its types replace `propTypes` and `index.d.ts`. The documentation reads the props from them, and it does not follow `Omit` or `Pick`, so give shared props a type of their own, as in `packages/yoga/src/Tag/web/types.ts`.

## Consequences

- Both engines run side by side until #67. The styles of styled-components are in no layer, so `styled(Tag)` in a component that has not moved still overrides Tag.
- A project has to import the stylesheet, or migrated components have no styles.
- CSS in no layer wins over any layer. A project with a reset such as `* { padding: 0 }` has to put it in a layer, or it changes the migrated components.
- Migrated components always have the v3 look, whatever theme `ThemeProvider` has. To change a value, set the `--krama-*` variable in CSS.
- `@layer` and `@property` need the [browsers that Tailwind CSS 4 supports](https://tailwindcss.com/docs/compatibility).
- In `cva`, a variant named `''` is ignored. Name it `default`.
- Native components stay on styled-components v4, a peer dependency of `packages/yoga` and `packages/system`. Changing its major version is still a breaking change.
