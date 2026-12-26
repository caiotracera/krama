# 0002: Keep styled-components v4 until the Tailwind CSS migration

Status: superseded by [0007](0007-tailwind-css-for-web-components.md)

## Context

Web and native components are styled with styled-components v4. They read tokens from the theme (`theme.yoga`) and take the style props of `packages/system`. The roadmap in the [README](../../README.md) replaces this on the Web with Tailwind CSS in phase 3.

## Decision

- Keep styled-components v4 as the only styling engine until phase 3 starts.
- Do not upgrade it to a newer major version, and do not add a second styling library, as part of other work.
- In phase 3, migrate Web components one at a time.

## Consequences

- New components follow the existing pattern: a `<Name>.theme.js` registered in `componentThemes.js`, with values taken from tokens.
- styled-components v4 is a peer dependency of `packages/yoga` and `packages/system`, so changing its major version is a breaking change for consumers.
- Native components depend on the same engine, so the Tailwind CSS migration does not cover them.
