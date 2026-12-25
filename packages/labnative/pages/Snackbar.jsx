import React, { useRef } from 'react';
import { View } from 'react-native';
import { Button, Snackbar } from '@kramaui/react';
import { CheckedFull } from '@kramaui/icons/src';

import { DocTitle } from '../components';

const SnackbarPage = () => {
  const snackbarRef = useRef();

  const handleOpenSnackbar = () => {
    snackbarRef.current.open();
  };

  return (
    <View flex={1} width="100%" alignItems="center">
      <DocTitle>Default Snackbar</DocTitle>

      <Button onPress={handleOpenSnackbar}>Tap to open snackbar</Button>

      <Snackbar
        variant="success"
        icon={CheckedFull}
        message="Feedback message"
        actionLabel="Action"
        onAction={() => {}}
        duration="default"
        bottomOffset={0}
        ref={snackbarRef}
      />
    </View>
  );
};

export default SnackbarPage;
