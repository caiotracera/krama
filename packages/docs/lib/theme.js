// JavaScript, with its types in theme.d.ts, for the reason explained in
// components/live-example/library.jsx. These two files of the library do not
// need `document`, so the server can load them.
import composeTheme from '@kramaui/react/src/Theme/theme/theme';
import { v3theme } from '@kramaui/react/src/Theme/theme/v3theme';
import tokens from '@kramaui/tokens';

/** The theme of the examples. */
export const theme = composeTheme(tokens, v3theme(tokens));
