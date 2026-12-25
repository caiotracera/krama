import React from 'react';
import { Skeleton } from '@kramaui/react';

import Stack from '../Stack';

export const Types = () => (
  <Stack>
    <Skeleton type="circular" width={48} height={48} />
    <Skeleton type="rectangular" width={400} height={100} />
    <Skeleton type="text" variant="h1" width={500} />
    <Skeleton type="text" variant="body1" width={500} />
    <Skeleton type="text" variant="h1" width={500} color="secondary" />
  </Stack>
);
