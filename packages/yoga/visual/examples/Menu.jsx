import React from 'react';
import { Home } from '@kramaui/icons';
import { Button, Menu } from '@kramaui/react';

const Example = ({ list, ...props }) => (
  <div style={{ display: 'flex', justifyContent: 'center' }}>
    <Menu {...props}>
      <Menu.Action>
        <Button.Text>Open menu</Button.Text>
      </Menu.Action>
      <Menu.List {...list}>
        <Menu.Item>Default</Menu.Item>
        <Menu.Item active>Active</Menu.Item>
        <Menu.Item disabled>Disabled</Menu.Item>
        <Menu.Item icon={Home}>Icon</Menu.Item>
        <Menu.Item href="https://example.com">Link</Menu.Item>
      </Menu.List>
    </Menu>
  </div>
);

export const Closed = () => <Example />;

export const OpenOnHover = () => <Example />;
OpenOnHover.hover = 'role=button';

export const OpenOnClick = () => <Example onMouseHover={false} />;
OpenOnClick.click = 'role=button';

export const OpenOnTheRight = () => (
  <Example onMouseHover={false} list={{ side: 'right', align: 'start' }} />
);
OpenOnTheRight.click = 'role=button';
