import type { ReactNode } from 'react';
import type {
  Component,
  PolymorphicComponent,
  PropsWithoutRefOf,
  SystemProps,
} from '../shared/types';

export type AccordionProps = PropsWithoutRefOf<
  'div',
  {
    title?: string;
    subtitle?: string;
    children: ReactNode;
    disabled?: boolean;
    expanded?: boolean;
    small?: boolean;
    hasHorizontalPadding?: boolean;
  }
>;

declare const Accordion: Component<AccordionProps> & {
  Content: PolymorphicComponent<'div', unknown>;
  Summary: PolymorphicComponent<'div', SystemProps>;
  Small: Component<AccordionProps>;
};

export default Accordion;
