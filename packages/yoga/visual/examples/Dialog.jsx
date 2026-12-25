import React from 'react';
import { Button, Dialog } from '@kramaui/react';

const Example = props => (
  <Dialog isOpen aria-label="Change plan" {...props}>
    <Dialog.Header>Do you want to change to the Platinum plan?</Dialog.Header>
    <Dialog.Content>
      The change will happen at the end of your billing cycle. Until then, enjoy
      your current plan.
    </Dialog.Content>
    <Dialog.Footer>
      <Button>Yes, change</Button>
      <Button.Text>Cancel</Button.Text>
    </Dialog.Footer>
  </Dialog>
);

export const Open = () => <Example onClose={() => {}} closeLabel="Close" />;

export const WithoutCloseButton = () => <Example />;

export const Mobile = () => <Example onClose={() => {}} closeLabel="Close" />;
Mobile.mobile = true;
