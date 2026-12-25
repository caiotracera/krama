import React from 'react';
import { Box, Checkbox } from '@kramaui/react';

import Stack from '../Stack';

const noop = () => {};

const States = props => (
  <Stack row>
    <Checkbox label="Unchecked" {...props} onChange={noop} />
    <Checkbox label="Checked" {...props} checked onChange={noop} />
    <Checkbox label="Indeterminate" {...props} indeterminate onChange={noop} />
  </Stack>
);

export const Variants = () => (
  <Stack>
    <States />
    <States disabled />
    <States helper="Helper text" />
    <States error="Error text" />
    <Box bg="stamina" padding="medium">
      <Stack>
        <States inverted />
        <States inverted disabled />
      </Stack>
    </Box>
  </Stack>
);

export const Switch = () => (
  <Stack row>
    <Checkbox.Switch onChange={noop} />
    <Checkbox.Switch checked onChange={noop} />
    <Checkbox.Switch disabled onChange={noop} />
    <Checkbox.Switch checked disabled onChange={noop} />
  </Stack>
);
