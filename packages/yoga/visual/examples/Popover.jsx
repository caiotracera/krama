import React from 'react';
import { Info } from '@kramaui/icons';
import { Icon, Popover } from '@kramaui/react';

const Example = props => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: 200 }}>
    <Popover
      title="Make wellbeing universal!"
      description="Your new favorite activity could be around the corner."
      {...props}
    >
      <Icon as={Info} size="large" ariaLabel="help" title="Help" />
    </Popover>
  </div>
);

export const Closed = () => <Example />;

export const Bottom = () => <Example />;
Bottom.click = 'role=button';

export const TopStart = () => <Example position="top-start" />;
TopStart.click = 'role=button';

export const LeftCenter = () => <Example position="left-center" />;
LeftCenter.click = 'role=button';

export const RightEnd = () => <Example position="right-end" />;
RightEnd.click = 'role=button';

export const OpenOnHover = () => <Example hover title={undefined} />;
OpenOnHover.hover = 'role=button';
