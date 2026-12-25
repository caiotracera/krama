import React from 'react';
import { AlertTriangle } from '@kramaui/icons';
import { Tag } from '@kramaui/react';

import Stack from '../Stack';

export const Default = () => (
  <Stack row>
    <Tag>default</Tag>
    <Tag variant="success">success</Tag>
    <Tag variant="informative">informative</Tag>
    <Tag variant="attention">attention</Tag>
    <Tag small>small</Tag>
    <Tag style={{ maxWidth: 110 }} ellipsis>
      a text that does not fit
    </Tag>
  </Stack>
);

export const Informative = () => (
  <Stack row>
    <Tag.Informative>default</Tag.Informative>
    <Tag.Informative variant="neutral">neutral</Tag.Informative>
    <Tag.Informative variant="success">success</Tag.Informative>
    <Tag.Informative variant="informative">informative</Tag.Informative>
    <Tag.Informative variant="attention">attention</Tag.Informative>
    <Tag.Informative variant="attention" icon={AlertTriangle}>
      icon
    </Tag.Informative>
    <Tag.Informative small>small</Tag.Informative>
    <Tag.Informative style={{ maxWidth: 110 }} ellipsis>
      a text that does not fit
    </Tag.Informative>
  </Stack>
);
