import React from 'react';
import { Slider } from '@kramaui/react';

import Stack from '../Stack';

export const Variants = () => (
  <Stack style={{ width: 500, gap: 60, alignItems: 'stretch' }}>
    <Slider values={[4]} min={0} max={10} minLabel={0} maxLabel={10} />
    <Slider values={[2, 7]} min={0} max={10} minLabel={0} maxLabel={10} />
    <Slider values={[3]} min={0} max={5} snapped />
    <Slider values={[1, 3]} min={0} max={5} snapped />
  </Stack>
);

export const Tooltip = () => (
  <div style={{ width: 500, padding: '100px 0' }}>
    <Slider
      values={[3]}
      min={0}
      max={7}
      tooltip={[
        {
          ribbon: 'My plan',
          title: 'Only',
          description: '$29.90',
          step: 3,
          visible: true,
        },
      ]}
    />
  </div>
);
Tooltip.press = 'role=slider';
