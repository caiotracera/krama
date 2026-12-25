import React from 'react';
import { Accordion, Text } from '@kramaui/react';

const Content = () => (
  <Accordion.Content>
    <Text.Small>Subtitle with some items</Text.Small>
  </Accordion.Content>
);

export const Closed = () => (
  <>
    <Accordion title="Default">
      <Content />
    </Accordion>
    <Accordion title="With subtitle" subtitle="Subtitle">
      <Content />
    </Accordion>
    <Accordion title="Disabled" subtitle="Subtitle" disabled>
      <Content />
    </Accordion>
    <Accordion title="No horizontal padding" hasHorizontalPadding={false}>
      <Content />
    </Accordion>
    <Accordion>
      <Accordion.Summary display="flex" justifyContent="space-between">
        <Text.Medium>Company</Text.Medium>
        <Text.Medium>$1000</Text.Medium>
      </Accordion.Summary>
      <Content />
    </Accordion>
    <Accordion.Small title="Small">
      <Content />
    </Accordion.Small>
    <Accordion.Small title="Small disabled" subtitle="Subtitle" disabled>
      <Content />
    </Accordion.Small>
  </>
);

export const Expanded = () => (
  <>
    <Accordion title="Default" subtitle="Subtitle" expanded>
      <Content />
    </Accordion>
    <Accordion.Small title="Small" expanded>
      <Content />
    </Accordion.Small>
  </>
);
