import React from 'react';
import { TextArea } from '@kramaui/react';

import Stack from '../Stack';

const noop = () => {};

export const States = () => (
  <Stack>
    <TextArea placeholder="Placeholder" />
    <TextArea label="Label" helper="Helper text" maxLength={20} />
    <TextArea label="Filled" value="Yoga" onChange={noop} />
    <TextArea label="Error" value="Yoga" error="Error text" onChange={noop} />
    <TextArea label="Disabled" value="Yoga" disabled />
    <TextArea label="Read only" value="Yoga" readOnly />
    <TextArea label="Full" full />
  </Stack>
);

export const Focus = () => <TextArea label="Focused" />;
Focus.focus = 'textarea';
