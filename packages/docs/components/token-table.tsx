import type { CSSProperties } from 'react';
import {
  getTokenRows,
  getValueColumns,
  type TokenGroup,
} from '@/lib/token-table';

const BOX = 'block h-12 w-24';

// How to show a value. The groups that are not here have no example.
const EXAMPLES: {
  [group in TokenGroup]?: {
    property: keyof CSSProperties;
    className: string;
    text?: string;
  };
} = {
  borders: {
    property: 'borderWidth',
    className: `${BOX} border-fd-foreground`,
  },
  colors: { property: 'backgroundColor', className: `${BOX} rounded border` },
  elevations: { property: 'boxShadow', className: `${BOX} bg-white` },
  fontSizes: { property: 'fontSize', className: '', text: 'Krama' },
  fontWeights: { property: 'fontWeight', className: '', text: 'Krama' },
  lineHeights: {
    property: 'lineHeight',
    className: 'block bg-fd-accent px-2',
    text: 'Krama',
  },
  radii: { property: 'borderRadius', className: `${BOX} bg-fd-primary` },
  spacing: { property: 'width', className: 'block h-4 bg-fd-primary' },
};

type TokenTableProps = {
  token: TokenGroup;
  /** shows the values of the theme instead of the tokens */
  theme?: boolean;
};

/** Every value of a group of design tokens. */
export function TokenTable({ token, theme }: TokenTableProps) {
  const rows = getTokenRows(token, theme);
  const { header, cells } = getValueColumns(rows);
  const example = EXAMPLES[token];

  // Unitless numbers are pixels here, except for the font weight.
  const style = (value: unknown): CSSProperties =>
    example
      ? {
          [example.property]:
            typeof value === 'number' && token !== 'fontWeights'
              ? `${value}px`
              : value,
        }
      : {};

  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            {header.map(name => (
              <th key={name}>{name}</th>
            ))}
            {example && <th>Example</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, position, value }, row) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
                {position && (
                  <div className="mt-1 text-xs text-fd-muted-foreground">
                    {position}
                  </div>
                )}
              </td>
              {cells[row].map((cell, column) => (
                <td key={header[column]}>{cell}</td>
              ))}
              {example && (
                <td>
                  <span className={example.className} style={style(value)}>
                    {example.text}
                  </span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
