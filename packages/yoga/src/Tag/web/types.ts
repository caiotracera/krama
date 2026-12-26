import type { ReactNode } from 'react';

/** The props that Tag and Tag.Informative share. */
export type TagBaseProps = {
  children: ReactNode;
  /** Can send small to use this variant */
  small?: boolean;
  /** After set a max-width can put ellipses for large texts */
  ellipsis?: boolean;
  /** Classes added to the tag. Use them, or `style`, for margins and sizes */
  className?: string;
};
