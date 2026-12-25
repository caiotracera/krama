import React from 'react';
import { Avatar, Text } from '@kramaui/react';

import Stack from '../Stack';

const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"><rect width="50" height="50" fill="teal"/><circle cx="25" cy="20" r="10" fill="white"/></svg>',
)}`;

export const Variants = () => (
  <Stack row>
    <Avatar />
    <Avatar src={photo} alt="A user" />
    <Avatar>
      <Text color="white">LC</Text>
    </Avatar>
    <Avatar.Circle />
    <Avatar.Circle src={photo} alt="A user" />
    <Avatar.Circle fill="vibin" width={64} height={64} />
  </Stack>
);
