/**
 * The CSS variables of the v3 theme are written by hand in the theme.css of
 * @kramaui/tokens. This compares them with the JavaScript tokens.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import tokens from '@kramaui/tokens';

import composeTheme, { v3theme } from './theme';

const css = readFileSync(
  path.join(__dirname, '../../../tokens/theme.css'),
  'utf8',
);
const theme = composeTheme(tokens, v3theme(tokens));

const kebab = name => name.replace(/[A-Z]/g, '-$&').toLowerCase();
const px = value => `${value}px`;
const compact = value => String(value).replace(/\s+/g, '').toLowerCase();

/** Turns nested tokens into variables, without the aliases by index. */
const variables = (prefix, values, format = value => value) =>
  Object.entries(values)
    .filter(([name]) => !/^\d+$/.test(name))
    .flatMap(([name, value]) =>
      typeof value === 'object'
        ? variables(`${prefix}-${kebab(name)}`, value, format)
        : [[`${prefix}-${kebab(name)}`, format(value)]],
    );

// The v3 theme already uses them under the name without "New".
const colors = Object.fromEntries(
  Object.entries(theme.colors).filter(([name]) => !name.endsWith('New')),
);

// The other keys are deprecated, or only change the weight of these.
const textStyles = Object.entries(theme.components.text).filter(
  ([name, style]) => style?.fontsize && !['p', 'small', 'tiny'].includes(name),
);

const expected = [
  ...variables('--color', colors),
  ...variables('--spacing', theme.spacing, px),
  ...variables('--radius', theme.radii, px),
  ...variables('--shadow', theme.elevations),
  ['--transition-duration-default', `${theme.transition.duration[1]}ms`],
  ['--ease-default', `cubic-bezier(${theme.transition.timing[0]})`],
  ['--font-base', `"${theme.baseFont.family}"`],
  ['--font-display', `"${theme.fonts.barlowCondensed.family}"`],
  ...variables('--font-weight', theme.fontWeights),
  ...variables('--text-size', theme.fontSizes, px),
  ...variables('--leading', theme.lineHeights, px),
  ...textStyles.flatMap(([name, style]) => {
    const variable = `--text-${kebab(name)}`;

    return [
      [variable, px(style.fontsize)],
      [`${variable}--line-height`, px(style.lineHeight)],
      [`${variable}--font-weight`, style.fontWeight],
      ...(style.letterSpacing
        ? [[`${variable}--letter-spacing`, px(style.letterSpacing)]]
        : []),
    ];
  }),
];

const toObject = entries =>
  Object.fromEntries(entries.map(([name, value]) => [name, compact(value)]));

describe('theme.css', () => {
  it('should have the tokens of the v3 theme', () => {
    const declared = [...css.matchAll(/^\s+(--[\w-]+):([^;]+);/gm)].map(
      ([, name, value]) => [name, value],
    );

    expect(toObject(declared)).toEqual(toObject(expected));
  });
});
