import React from 'react';
import { Snackbar } from '@kramaui/react';

const noop = () => {};

const Example = props => (
  <Snackbar
    open
    message="Wellbeing is now universal."
    onClose={noop}
    ariaLabelClose="Close"
    {...props}
  />
);

export const Success = () => <Example />;
export const Info = () => <Example variant="info" hideCloseButton />;
export const Failure = () => (
  <Example variant="failure" actionLabel="Retry" onAction={noop} />
);
export const WithoutIcon = () => <Example hideIcon />;

export const Mobile = () => (
  <Example
    message="A longer message, which takes more than one line on a phone."
    actionLabel="Action"
    onAction={noop}
  />
);
Mobile.mobile = true;
