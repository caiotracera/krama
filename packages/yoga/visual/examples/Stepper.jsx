import React from 'react';
import { Stepper, Text } from '@kramaui/react';

import Stack from '../Stack';

const Example = props => (
  <Stepper {...props}>
    <Stepper.Step label="Confirm">
      <Text>Confirm the booking</Text>
    </Stepper.Step>
    <Stepper.Step label="Booked">
      <Text>The class is booked</Text>
    </Stepper.Step>
    <Stepper.Step label="Check-in">
      <Text>Do the check-in</Text>
    </Stepper.Step>
  </Stepper>
);

export const Steps = () => (
  <Stack>
    <Example activeStep={0} />
    <Example activeStep={1} />
    <Example activeStep={2} />
    <Example activeStep={1} secondary />
  </Stack>
);
