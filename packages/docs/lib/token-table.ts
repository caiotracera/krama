import tokens from '@kramaui/tokens';
import { theme } from './theme';

export type TokenGroup =
  | 'borders'
  | 'breakpoints'
  | 'colors'
  | 'elevations'
  | 'fonts'
  | 'fontSizes'
  | 'fontWeights'
  | 'lineHeights'
  | 'radii'
  | 'spacing';

type TokenRow = {
  name: string;
  /** the same token by its position, such as `spacing[2]` */
  position: string;
  value: unknown;
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const rowsOf = (values: object, path: string, nested: boolean): TokenRow[] =>
  Object.entries(values)
    .filter(([key]) => !/^\d+$/.test(key))
    .flatMap(([key, value], index) => {
      const name = `${path}.${key}`;

      if (nested && isObject(value)) return rowsOf(value, name, nested);

      return {
        name,
        position: index in values ? `${path}[${index}]` : '',
        value,
      };
    });

/** The tokens of a group, or the values that the theme gives to them. */
export const getTokenRows = (token: TokenGroup, fromTheme = false) => {
  const source: Record<string, object> = fromTheme ? theme : tokens;
  const rows = rowsOf(
    source[token],
    fromTheme ? `theme.${token}` : token,
    token === 'colors',
  );

  if (!fromTheme || token !== 'colors') return rows;

  // The names that only the theme has come first: they say what a color is for.
  const isToken = ({ name }: TokenRow) =>
    name.replace('theme.colors.', '') in tokens.colors;

  return [
    ...rows.filter(row => !isToken(row)),
    ...rows.filter(row => isToken(row)),
  ];
};

const text = (value: unknown) =>
  Array.isArray(value) ? value.join(', ') : String(value);

/** The value columns of the table, one for each field of the values. */
export const getValueColumns = (rows: TokenRow[]) => {
  const fields = isObject(rows[0].value) ? Object.keys(rows[0].value) : [];

  return {
    header: fields.length
      ? fields.map(field => field[0].toUpperCase() + field.slice(1))
      : ['Value'],
    cells: rows.map(({ value }) =>
      isObject(value) ? fields.map(field => text(value[field])) : [text(value)],
    ),
  };
};
