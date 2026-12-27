import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** False on the server and in the first render, so that both match. */
export const useIsBrowser = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
