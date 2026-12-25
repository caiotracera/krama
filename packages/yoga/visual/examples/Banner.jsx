import React from 'react';
import { AlertTriangle } from '@kramaui/icons';
import { Banner } from '@kramaui/react';

import Stack from '../Stack';

const action = label => ({ label, action: () => {} });

export const Variants = () => (
  <Stack>
    <Banner variant="success" message="Success banner" />
    <Banner variant="informative" message="Informative banner" />
    <Banner variant="attention" message="Attention banner" />
    <Banner
      variant="attention"
      icon={AlertTriangle}
      message="Banner with an icon"
    />
  </Stack>
);

export const Actions = () => (
  <Stack>
    <Banner
      variant="success"
      message="One action"
      primaryButton={action('Primary')}
    />
    <Banner
      variant="informative"
      icon={AlertTriangle}
      message="Two actions"
      primaryButton={action('Primary')}
      secondaryButton={action('Secondary')}
    />
  </Stack>
);
