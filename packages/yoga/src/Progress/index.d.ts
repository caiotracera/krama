import type {
  ColorVariant,
  Component,
  PropsOf,
  SystemProps,
} from '../shared/types';

export type ProgressProps = PropsOf<
  'div',
  SystemProps & {
    label?: {
      /** up to 3 characters */
      value?: string | number;
      placement?: 'left' | 'right';
    };
    max?: number;
    value?: number;
    variant?: ColorVariant;
  }
>;

declare const Progress: Component<ProgressProps>;

export default Progress;
