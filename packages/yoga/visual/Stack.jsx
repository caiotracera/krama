import React from 'react';

/** Lays out the variants of an example, with plain CSS so it never changes. */
const Stack = ({ row, style, ...props }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: row ? 'row' : 'column',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      gap: 16,
      ...style,
    }}
    {...props}
  />
);

export default Stack;
