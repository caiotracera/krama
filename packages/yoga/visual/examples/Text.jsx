import React from 'react';
import { Box, Text } from '@kramaui/react';

const styles = [
  'Display1',
  'Display2',
  'Display3',
  'Display4',
  'DisplayNumber',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'Body1',
  'Body2',
  'Caption',
  'Overline',
  'SectionTitle',
  'SmallestException',
  'Small',
  'Tiny',
  'Light',
  'Regular',
  'Medium',
  'Bold',
  'Black',
];

export const Styles = () => (
  <>
    <Text>Text</Text>
    {styles.map(name => {
      const Style = Text[name];

      return <Style key={name}>{name} 123</Style>;
    })}
  </>
);

export const Props = () => (
  <>
    <Text.H2 color="primary">Primary color</Text.H2>
    <Text.H2 bold>Bold</Text.H2>
    <Text.H2 light>Light</Text.H2>
    <Text fontSize="xlarge">Font size</Text>
    <Box width={300}>
      <Text numberOfLines={2}>
        Krama is Sanskrit for step-by-step progression, the order that takes a
        practice from one stage to the next, without skipping any of them.
      </Text>
    </Box>
    <Box bg="stamina">
      <Text inverted>Inverted</Text>
    </Box>
  </>
);
