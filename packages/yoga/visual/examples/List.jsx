import React from 'react';
import { List, Text } from '@kramaui/react';

import Stack from '../Stack';

const Example = props => (
  <List {...props}>
    <List.Item>
      <Text>First</Text>
    </List.Item>
    <List.Item>
      <Text>Second</Text>
    </List.Item>
    <List.LinkItem href="https://example.com">
      <Text>Link</Text>
    </List.LinkItem>
  </List>
);

export const Variants = () => (
  <Stack>
    <Example />
    <Example divided={false} />
    <Example horizontal />
  </Stack>
);
