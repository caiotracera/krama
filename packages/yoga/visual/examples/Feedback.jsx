import React from 'react';
import { Feedback } from '@kramaui/react';

import Stack from '../Stack';

const Example = props => (
  <Feedback
    title="Welcome to Krama"
    description="Thousands of gyms, studios and wellness apps."
    {...props}
  >
    <Feedback.Caption>Caption</Feedback.Caption>
    <Feedback.PrimaryButton>Ok</Feedback.PrimaryButton>
    <Feedback.SecondaryButton>Cancel</Feedback.SecondaryButton>
  </Feedback>
);

export const Variants = () => (
  <Stack>
    <Example variant="success" />
    <Example variant="informative" />
    <Example variant="attention" />
    <Example variant="delayed" />
  </Stack>
);

export const NotCentered = () => (
  <Example
    variant="success"
    center={false}
    description={['Thousands of gyms.', 'New activities every week.']}
  />
);

export const Mobile = () => <Example variant="success" />;
Mobile.mobile = true;
