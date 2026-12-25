import React from 'react';
import { Input } from '@kramaui/react';

import Stack from '../Stack';

const noop = () => {};

export const States = () => (
  <Stack>
    <Input label="Empty" />
    <Input label="Helper" helper="Helper text" maxLength={20} />
    <Input label="Filled" value="Yoga" onChange={noop} />
    <Input
      label="Not cleanable"
      value="Yoga"
      cleanable={false}
      onChange={noop}
    />
    <Input label="Error" value="Yoga" error="Error text" onChange={noop} />
    <Input label="Disabled" disabled />
    <Input label="Disabled" value="Yoga" disabled />
    <Input label="Read only" value="Yoga" readOnly />
    <Input placeholder="No label" />
    <Input label="Full" full />
  </Stack>
);

export const Types = () => (
  <Stack>
    <Input.Email label="Email" value="me@example.com" onChange={noop} />
    <Input.Number label="Number" value={42} onChange={noop} />
    <Input.Password label="Password" value="secret" onChange={noop} />
    <Input.Tel label="Telephone" value="912345678" onChange={noop} />
    <Input.Phone
      label="Phone"
      defaultCountry="pt"
      value="+351912345678"
      helper="Helper text"
      onChange={noop}
    />
    <Input.Phone
      label="Phone"
      defaultCountry="br"
      error="Error text"
      onChange={noop}
    />
  </Stack>
);

export const Focus = () => <Input label="Focused" />;
Focus.focus = 'input';

export const PasswordVisible = () => (
  <Input.Password label="Password" value="secret" onChange={noop} />
);
PasswordVisible.click = 'role=button';

export const PhoneCountries = () => (
  <Input.Phone
    label="Phone"
    defaultCountry="pt"
    countries={['br', 'pt', 'us']}
    onChange={noop}
  />
);
PhoneCountries.click = '.flag-dropdown';
