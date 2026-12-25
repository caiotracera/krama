import React from 'react';
import { BottomSheet, Button } from '@kramaui/react';

const Example = () => (
  <BottomSheet
    isOpen
    aria-label="Eligibility"
    onClose={() => {}}
    closeLabel="Close"
  >
    <BottomSheet.Header>We confirm your eligibility</BottomSheet.Header>
    <BottomSheet.Content>
      Double check your info and company selection. If it still doesn’t work,
      contact your HR team.
    </BottomSheet.Content>
    <BottomSheet.Footer>
      <Button>Ok, I understand</Button>
      <Button.Text>Cancel</Button.Text>
    </BottomSheet.Footer>
  </BottomSheet>
);

export const Open = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;
