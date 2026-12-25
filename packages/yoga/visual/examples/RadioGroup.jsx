import React from 'react';
import { RadioGroup } from '@kramaui/react';

import Stack from '../Stack';

const noop = () => {};

const Buttons = props => (
  <RadioGroup selectedValue="now" onChange={noop} {...props}>
    <RadioGroup.Button value="24h">24 hours</RadioGroup.Button>
    <RadioGroup.Button value="now">Open now</RadioGroup.Button>
    <RadioGroup.Button value="sundays">On Sundays</RadioGroup.Button>
  </RadioGroup>
);

export const Button = () => (
  <Stack>
    <Buttons name="default" />
    <Buttons name="small" small />
    <Buttons name="full" full />
  </Stack>
);

export const Radio = () => (
  <RadioGroup name="radio" selectedValue="now" onChange={noop}>
    <RadioGroup.Radio aria-label="Opening hours" value="24h" />
    <RadioGroup.Radio aria-label="Opening hours" value="now" />
    <RadioGroup.Radio aria-label="Opening hours" value="sundays" disabled />
  </RadioGroup>
);
