import type { ReactNode } from 'react';
import type { ButtonProps, ButtonTextProps } from '../Button';
import type { TextProps } from '../Text';
import type {
  Component,
  PolymorphicComponent,
  PropsWithoutRefOf,
} from '../shared/types';

export type FeedbackProps = PropsWithoutRefOf<
  'div',
  {
    variant: 'success' | 'informative' | 'attention' | 'delayed';
    title?: string;
    description: string | string[];
    children?: ReactNode;
    center?: boolean;
  }
>;

declare const Feedback: Component<FeedbackProps> & {
  Title: PolymorphicComponent<'h1', TextProps>;
  PrimaryButton: PolymorphicComponent<'button', ButtonProps>;
  SecondaryButton: PolymorphicComponent<'button', ButtonTextProps>;
  Caption: PolymorphicComponent<'p', TextProps>;
};

export default Feedback;
