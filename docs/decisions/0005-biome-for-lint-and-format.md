# 0005: Lint and format with Biome

Status: accepted

## Context

The lint used ESLint with `eslint-config-airbnb`, which has no release for ESLint 9 or later, and ESLint 8 and 9 are no longer supported. ESLint 10 works, but two of the plugins the repository needs do not declare support for it, and the preset has to be replaced by a list of rules to maintain. Prettier was a separate tool with its own plugin.

## Decision

- Use Biome for lint and format, with one `biome.json` at the root. It replaces ESLint, Prettier and their plugins.
- Follow the recommended rules of Biome, with the React and test ones, instead of recreating the Airbnb rules. Change a rule only for a reason that applies to this repository.
- Keep the format the code already had: spaces, single quotes and no parentheses around a single arrow function argument.
- Pin the exact version, because a new one can change rules and format.

## Consequences

- Biome has no rule that requires `propTypes`. Review them by hand until the components move to TypeScript. `packages/yoga/src/types.test.jsx` still compares them with the public types.
- `.mdx` files are not formatted.
- Import sorting is off, because turning it on changes more than 400 files. It can be turned on in a change of its own.
- The React Native rules are off. They take any text outside `Text` for a mistake, in Web files too.
- Warnings fail the lint too, so none can pile up. Where a rule does not fit the code, silence it there with a reason.
- To silence a rule, write `// biome-ignore lint/group/rule: reason`. An unused one is reported.
