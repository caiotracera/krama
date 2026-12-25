import React from 'react';
import { Close, Upload2 } from '@kramaui/icons';
import { Heading } from '@kramaui/react';

const noop = () => {};

const Example = () => (
  <>
    <Heading>
      <Heading.Title>Only title</Heading.Title>
    </Heading>
    <Heading>
      <Heading.BackButton aria-label="Back" onClick={noop} />
      <Heading.Title>Back button</Heading.Title>
    </Heading>
    <Heading>
      <Heading.BackButton aria-label="Back" onClick={noop} />
      <Heading.Title>Right buttons</Heading.Title>
      <Heading.RightButton aria-label="Action" onClick={noop} icon={Upload2} />
      <Heading.RightButton
        aria-label="Action"
        onClick={noop}
        icon={Close}
        secondary={false}
      />
    </Heading>
    <Heading noPadding>
      <Heading.Title>No padding</Heading.Title>
    </Heading>
    <Heading bg="primary">
      <Heading.Title>Background</Heading.Title>
    </Heading>
  </>
);

export const Desktop = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;
