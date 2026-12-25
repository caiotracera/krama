import React from 'react';
import { AutoComplete } from '@kramaui/react';

import Stack from '../Stack';

const options = ['Amsterdam', 'Madrid', 'Milan', 'New York', 'Paris'];

export const States = () => (
  <Stack>
    <AutoComplete label="Empty" options={options} />
    <AutoComplete label="Filled" value="Milan" options={options} />
    <AutoComplete label="Error" error="Choose a city" options={options} />
    <AutoComplete label="Disabled" disabled options={options} />
    <AutoComplete label="Full" full options={options} />
  </Stack>
);

export const Matches = () => (
  <AutoComplete label="City" value="Mi" options={options} />
);
Matches.click = 'input';

export const Open = () => (
  <AutoComplete label="City" options={options} highlightFirst />
);
Open.click = '[aria-label="Open suggestions"]';
