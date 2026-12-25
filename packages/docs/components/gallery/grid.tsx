'use client';

import { galleries } from '../live-example/library';
import type { GalleryName } from '.';

export default function Grid({ name }: { name: GalleryName }) {
  const size = name === 'Illustrations' ? 160 : 24;

  return (
    <ul
      className="not-prose my-6 grid gap-4 text-xs"
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${size + 96}px, 1fr))`,
      }}
    >
      {Object.entries(galleries[name]).map(([label, Drawing]) => (
        <li
          key={label}
          className="flex flex-col items-center gap-2 text-center"
        >
          <Drawing width={size} height={size} aria-hidden />
          <span className="max-w-full wrap-anywhere">{label}</span>
        </li>
      ))}
    </ul>
  );
}
