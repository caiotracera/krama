'use client';

import { lazy, Suspense } from 'react';
import { useIsBrowser } from '@/lib/use-is-browser';

const Grid = lazy(() => import('./grid'));

export type GalleryName = 'FlagsIcons' | 'UIIcons' | 'Illustrations';

/** Every icon or illustration with its name. Drawn only in the browser: they are too many for the HTML of the page. */
export function Gallery({ name }: { name: GalleryName }) {
  const loading = <p data-loading>Loading…</p>;

  if (!useIsBrowser()) return loading;

  return (
    <Suspense fallback={loading}>
      <Grid name={name} />
    </Suspense>
  );
}
