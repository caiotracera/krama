import React from 'react';
import { Box } from '@kramaui/react';

import Stack from '../Stack';

export const StyleProps = () => (
  <Stack>
    <Box
      border="small"
      borderRadius="small"
      color="feedback.success.dark"
      padding="small"
      display="flex"
      flexDirection="column"
      alignItems="center"
    >
      <span>Making</span>
      <span>wellbeing</span>
      <span>universal</span>
    </Box>
    <Box bg="primary" color="white" ph="large" pv="xsmall" elevation="medium">
      Background and elevation
    </Box>
    <Box width={200} height={50} mt="large" bg="clear" textAlign="right">
      Size and margin
    </Box>
  </Stack>
);
