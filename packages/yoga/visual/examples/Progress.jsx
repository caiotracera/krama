import React from 'react';
import { Progress } from '@kramaui/react';

import Stack from '../Stack';

export const Variants = () => (
  <Stack style={{ width: 500, alignItems: 'stretch' }}>
    <Progress max={100} value={0} />
    <Progress max={100} value={65} />
    <Progress max={100} value={100} />
    <Progress max={100} value={40} label={{ value: 40, placement: 'left' }} />
    <Progress max={100} value={40} label={{ value: 40, placement: 'right' }} />
    <Progress max={100} value={70} variant="secondary" />
  </Stack>
);
