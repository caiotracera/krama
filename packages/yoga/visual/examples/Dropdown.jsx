import React from 'react';
import { Dropdown } from '@kramaui/react';

import Stack from '../Stack';

const options = [
  { label: 'Yoga', value: 'yoga' },
  { label: 'Crossfit', value: 'crossfit' },
  { label: 'Tennis', value: 'tennis' },
  { label: 'Pilates', value: 'pilates' },
  { label: 'Running', value: 'running' },
];
const selected = options.map(option => ({
  ...option,
  selected: option.value === 'crossfit',
}));

export const States = () => (
  <Stack>
    <Dropdown label="Activity" options={options} />
    <Dropdown label="Activity" options={selected} />
    <Dropdown label="Activity" options={options} error="Choose an activity" />
    <Dropdown label="Activity" options={options} disabled />
    <Dropdown label="Activity" options={selected} disabled />
    <Dropdown label="Activity" options={options} full />
  </Stack>
);

export const Open = () => <Dropdown label="Activity" options={selected} />;
Open.click = 'role=button';

export const OpenWithoutMaxHeight = () => (
  <Dropdown label="Activity" options={options} isMaxHeight={false} />
);
OpenWithoutMaxHeight.click = 'role=button';
