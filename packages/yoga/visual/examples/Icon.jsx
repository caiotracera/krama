import React from 'react';
import { AlertCircle, Home } from '@kramaui/icons';
import { Icon } from '@kramaui/react';

import Stack from '../Stack';

export const Variants = () => (
  <Stack row>
    <Icon as={Home} />
    <Icon as={Home} size="small" />
    <Icon as={Home} size="large" />
    <Icon as={Home} width="xxlarge" height="xxlarge" />
    <Icon as={AlertCircle} size="large" fill="energy" />
    <Icon as={AlertCircle} size="large" stroke="vibin" />
    <Icon as={AlertCircle} size="large" margin="medium" fill="stamina" />
    <Icon as={Home} size="large" ariaLabel="home" title="Home" />
  </Stack>
);
