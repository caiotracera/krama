// The only file that imports the library. It is JavaScript, with its types in
// library.d.ts, so that TypeScript does not check the source of the library,
// which uses the React 18 types, with the React 19 types of this site.
import * as Helpers from '@kramaui/helpers';
import * as Icons from '@kramaui/icons';
import * as Illustrations from '@kramaui/illustrations';
import * as Components from '@kramaui/react';
import '@kramaui/react/styles.css';
import * as System from '@kramaui/system';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

// A name in two packages means the first one, such as Box and the Box icon.
const PACKAGES = [
  ['@kramaui/react', Components],
  ['@kramaui/helpers', Helpers],
  ['@kramaui/system', System],
  ['@kramaui/illustrations', Illustrations],
  ['@kramaui/icons', Icons],
];

/** What the code of an example can use without an import. */
export const scope = Object.assign(
  {},
  ...PACKAGES.map(([, exported]) => exported).reverse(),
  { styled, useEffect, useRef, useState },
);

/** The imports that the code needs in an app. */
export const importsOf = code => {
  const seen = new Set();
  const words = new Set(code.match(/(?<=[<{(]|\bas=\{)[A-Z]\w*/g));

  return PACKAGES.flatMap(([name, exported]) => {
    const used = [...words].filter(
      word => !seen.has(word) && Object.hasOwn(exported, word),
    );

    for (const word of used) seen.add(word);

    return used.length
      ? [`import { ${used.sort().join(', ')} } from '${name}';`]
      : [];
  }).join('\n');
};

export const Theme = ({ children }) => (
  <Components.ThemeProvider theme={Components.v3theme}>
    {children}
  </Components.ThemeProvider>
);
