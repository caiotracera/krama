import React from 'react';
import { Star } from '@kramaui/icons';
import { Button, Header, Icon } from '@kramaui/react';

import Stack from '../Stack';

const CustomLogo = () => <Icon as={Star} size="large" />;

const Example = () => (
  <Stack style={{ alignItems: 'stretch' }}>
    <Header />
    <Header link="/" />
    <Header logo={CustomLogo} />
    <Header>
      <Button small>Sign in</Button>
    </Header>
  </Stack>
);

export const Desktop = () => <Example />;

export const Mobile = () => <Example />;
Mobile.mobile = true;
