'use client';

import { lazy, type ReactNode, Suspense, useSyncExternalStore } from 'react';

const Playground = lazy(() => import('./playground'));

const subscribe = () => () => {};

type LiveExampleProps = {
  code: string;
  /** the code calls `render()` instead of being one JSX element */
  noInline?: boolean;
  /** the highlighted code, shown until the example runs */
  children: ReactNode;
};

/** An editable example. It runs only in the browser: the library needs `document`. */
export function LiveExample({ children, ...props }: LiveExampleProps) {
  const isBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isBrowser) return children;

  return (
    <Suspense fallback={children}>
      <Playground {...props} />
    </Suspense>
  );
}
