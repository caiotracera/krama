# 0005: List the ESLint rules instead of using a preset

Status: accepted

## Context

The lint used `eslint-config-airbnb`, which has no release for ESLint 9 or later, and ESLint 8 and 9 are no longer supported. The preset enabled more than 200 rules, many about style or patterns the code does not use, such as class components.

## Decision

- Use ESLint 10 with one flat config, `eslint.config.js`, for all packages.
- Start from the recommended rules of ESLint, `typescript-eslint` and `eslint-plugin-react`, and the strict rules of `eslint-plugin-jsx-a11y`.
- List the other rules by hand: the Airbnb ones that catch mistakes or keep the code consistent. Leave formatting to Prettier.
- Add `eslint-plugin-react-hooks`, which the previous setup did not have.

## Consequences

- `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not declare support for ESLint 10. `fixupPluginRules` from `@eslint/compat` makes them work, and Yarn warns about their peer dependencies. Remove the wrapper when they support it.
- `eslint-plugin-import-x` replaces `eslint-plugin-import`, which does not declare support for ESLint 10 either.
- `react-hooks/exhaustive-deps` is a warning, because fixing the existing cases changes when effects run.
- An `eslint-disable` comment that no longer hides a problem is an error.
