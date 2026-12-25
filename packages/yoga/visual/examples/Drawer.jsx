import React from 'react';
import { Button, Drawer } from '@kramaui/react';

const Example = () => (
  <Drawer isOpen aria-label="Settings" onClose={() => {}} closeLabel="Close">
    <Drawer.Header>Drawer title</Drawer.Header>
    <Drawer.Content>Drawer content</Drawer.Content>
    <Drawer.Footer>
      <Button>Save</Button>
      <Button.Text>Cancel</Button.Text>
    </Drawer.Footer>
  </Drawer>
);

export const Open = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;
