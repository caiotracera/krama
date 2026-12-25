import React from 'react';
import { Spinner } from '@kramaui/react';

import Stack from '../Stack';

// Animations are stopped, so this records the size and color.
export const Variants = () => (
  <Stack row>
    <Spinner />
    <Spinner size="large" />
    <Spinner size="xxxlarge" color="vibin" />
  </Stack>
);
