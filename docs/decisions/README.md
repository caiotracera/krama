# Decision records

Short notes on choices that look odd without their context. Read the relevant one before you undo a choice it covers.

| Record                                                     | Decision                                                  |
| ---------------------------------------------------------- | --------------------------------------------------------- |
| [0001](0001-independent-fork.md)                           | Continue as an independent, Web-first fork                |
| [0002](0002-styled-components-until-tailwind.md)           | Superseded by 0007                                        |
| [0003](0003-yarn-v1-lerna-nx.md)                           | Keep Yarn v1, Lerna and Nx together                       |
| [0004](0004-native-dependencies-outside-the-workspaces.md) | Keep the native dependencies outside the workspaces       |
| [0005](0005-biome-for-lint-and-format.md)                  | Lint and format with Biome instead of ESLint and Prettier |
| [0006](0006-nextjs-and-fumadocs-for-the-docs.md)           | Build the documentation site with Next.js and Fumadocs    |
| [0007](0007-tailwind-css-for-web-components.md)            | Style the Web components with Tailwind CSS                |
| [0008](0008-pnpm-instead-of-yarn-v1.md)                    | Replace Yarn v1 with pnpm                                 |

To add one, copy the headings of an existing record (Status, Context, Decision, Consequences), use the next number, and add a row here. When a decision changes, write a new record and mark the old one as superseded instead of rewriting it.
