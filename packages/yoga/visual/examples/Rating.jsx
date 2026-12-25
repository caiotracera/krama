import React from 'react';
import { LikeFilled } from '@kramaui/icons';
import { Rating } from '@kramaui/react';

import Stack from '../Stack';

export const Variants = () => (
  <Stack>
    <Rating value={0} />
    <Rating value={2.5} />
    <Rating value={5} />
    <Rating value={3} max={10} />
    <Rating value={3.5} icon={{ type: LikeFilled, size: 24 }} />
    <Rating value={2} readOnly={false} />
  </Stack>
);
