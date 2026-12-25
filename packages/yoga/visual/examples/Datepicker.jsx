import React from 'react';
import { Datepicker } from '@kramaui/react';

import Stack from '../Stack';

const noop = () => {};
const day = number => new Date(Date.UTC(2026, 0, number));

export const States = () => (
  <Stack>
    <Datepicker type="single" onSelectSingle={noop} />
    <Datepicker type="single" placeholder="When?" onSelectSingle={noop} />
    <Datepicker type="single" startDate={day(15)} onSelectSingle={noop} />
    <Datepicker type="range" startDate={day(6)} endDate={day(20)} />
    <Datepicker type="single" startDate={day(15)} disabled />
    <Datepicker
      type="single"
      error="Choose a date"
      style={{ marginBottom: 24 }}
    />
    <Datepicker type="single" fullWidth />
  </Stack>
);

export const Open = () => (
  <Datepicker type="single" startDate={day(20)} onSelectSingle={noop} />
);
Open.click = 'role=button';

export const OpenRange = () => (
  <Datepicker type="range" startDate={day(6)} endDate={day(20)} />
);
OpenRange.click = 'role=button';

export const OpenWithoutPastDates = () => (
  <Datepicker type="single" onSelectSingle={noop} disablePastDates />
);
OpenWithoutPastDates.click = 'role=button';
