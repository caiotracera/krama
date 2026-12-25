import React from 'react';
import { ChevronDown, MapPin } from '@kramaui/icons';
import { Chips } from '@kramaui/react';

import Stack from '../Stack';

const States = props => (
  <Stack row>
    <Chips {...props}>Default</Chips>
    <Chips {...props} selected>
      Selected
    </Chips>
    <Chips {...props} disabled>
      Disabled
    </Chips>
    <Chips {...props} selected disabled>
      Selected and disabled
    </Chips>
  </Stack>
);

export const Variants = () => (
  <Stack>
    <States />
    <States icons={[ChevronDown]} />
    <States icons={[ChevronDown, MapPin]} />
    <States counter={3} />
  </Stack>
);
