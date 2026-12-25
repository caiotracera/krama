import React from 'react';
import { Divider, Text } from '@kramaui/react';

import Stack from '../Stack';

export const Directions = () => (
  <Stack>
    <div style={{ width: '100%' }}>
      <Text>First</Text>
      <Divider />
      <Text>Second</Text>
    </div>
    <Stack row style={{ height: 50, alignItems: 'stretch' }}>
      <Text>First</Text>
      <Divider vertical />
      <Text>Second</Text>
    </Stack>
  </Stack>
);
