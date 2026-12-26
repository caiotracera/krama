import { cva } from 'class-variance-authority';

/** The box that Tag and Tag.Informative share. */
export const tagBox = cva(
  'krama:inline-flex krama:items-center krama:justify-center krama:rounded-xsmall krama:border',
  {
    variants: {
      small: {
        true: 'krama:px-xxxsmall krama:py-zero',
        false: 'krama:px-xxsmall krama:py-xxxsmall',
      },
    },
  },
);

export const tagText = cva(
  'krama:m-zero krama:p-zero krama:font-base krama:text-overline krama:text-text-primary',
  { variants: { ellipsis: { true: 'krama:line-clamp-1' } } },
);
