'use client';

import { lazy, type ReactNode, Suspense } from 'react';
import { useIsBrowser } from '@/lib/use-is-browser';

const Playground = lazy(() => import('./playground'));

type LiveExampleProps = {
  code: string;
  /** the code calls `render()` instead of being one JSX element */
  noInline?: boolean;
  /** the highlighted code, shown until the example runs */
  children: ReactNode;
};

/** An editable example. It runs only in the browser: the library needs `document`. */
export function LiveExample({ children, ...props }: LiveExampleProps) {
  // scripts/check-site.mjs waits until nothing is loading.
  const loading = <div data-loading>{children}</div>;

  if (!useIsBrowser()) return loading;

  return (
    <Suspense fallback={loading}>
      <Playground {...props} />
    </Suspense>
  );
}
