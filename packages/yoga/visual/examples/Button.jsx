import React from 'react';
import { Booking } from '@kramaui/icons';
import { Box, Button } from '@kramaui/react';

import Stack from '../Stack';

const label = 'Find an activity';

const Variants = ({ as: Component }) => (
  <Stack>
    <Stack row>
      <Component>{label}</Component>
      <Component secondary>{label}</Component>
      <Component small>{label}</Component>
      <Component disabled>{label}</Component>
      <Component href="https://example.com">Link</Component>
    </Stack>
    <Stack row>
      <Component icon={Booking}>{label}</Component>
      <Component icon={Booking} secondary>
        {label}
      </Component>
      <Component icon={Booking} disabled>
        {label}
      </Component>
    </Stack>
    <Box bg="stamina" padding="medium">
      <Stack row>
        <Component inverted>{label}</Component>
        <Component inverted icon={Booking}>
          {label}
        </Component>
        <Component inverted disabled>
          {label}
        </Component>
      </Stack>
    </Box>
    <Component full>{label}</Component>
  </Stack>
);

export const Default = () => <Variants as={Button} />;
export const Outline = () => <Variants as={Button.Outline} />;
export const Text = () => <Variants as={Button.Text} />;
export const Link = () => <Variants as={Button.Link} />;

export const Icon = () => (
  <Stack row>
    <Button.Icon aria-label="Book" icon={Booking} />
    <Button.Icon aria-label="Book" icon={Booking} secondary />
    <Button.Icon aria-label="Book" icon={Booking} small />
    <Button.Icon aria-label="Book" icon={Booking} small secondary />
    <Button.Icon aria-label="Book" icon={Booking} inverted />
    <Button.Icon aria-label="Book" icon={Booking} inverted secondary />
    <Button.Icon aria-label="Book" icon={Booking} disabled />
  </Stack>
);

export const Loading = () => (
  <Stack row>
    <Button isLoading>{label}</Button>
    <Button isLoading icon={Booking}>
      {label}
    </Button>
    <Button.Outline isLoading>{label}</Button.Outline>
    <Button.Outline isLoading secondary>
      {label}
    </Button.Outline>
    <Button.Icon aria-label="Book" isLoading icon={Booking} />
  </Stack>
);

export const Hover = () => <Button>{label}</Button>;
Hover.hover = 'role=button';

export const Focus = () => <Button>{label}</Button>;
Focus.focus = 'role=button';

export const OutlineHover = () => <Button.Outline>{label}</Button.Outline>;
OutlineHover.hover = 'role=button';

export const TextHover = () => <Button.Text>{label}</Button.Text>;
TextHover.hover = 'role=button';

export const LinkHover = () => <Button.Link>{label}</Button.Link>;
LinkHover.hover = 'role=button';
