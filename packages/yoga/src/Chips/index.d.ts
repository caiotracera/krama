import type { MouseEventHandler, ReactNode } from 'react';
import type { IconNode, PolymorphicComponent } from '../shared/types';

export type ChipsProps = {
  children?: ReactNode;
  selected?: boolean;
  counter?: number;
  disabled?: boolean;
  /** up to two icons: the first goes after the text, the second before it */
  icons?: IconNode[];
  onToggle?: MouseEventHandler<HTMLButtonElement>;
};

declare const Chips: PolymorphicComponent<'button', ChipsProps>;

export default Chips;
