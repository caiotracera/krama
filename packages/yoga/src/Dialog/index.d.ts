import type { MouseEvent, ReactNode } from 'react';
import type { TextProps } from '../Text';
import type {
  Component,
  PolymorphicComponent,
  PropsOf,
  SystemProps,
} from '../shared/types';

export type DialogProps = PropsOf<
  'div',
  {
    /** id of the element that holds the dialog */
    dialogId?: string;
    isOpen?: boolean;
    hideCloseButton?: boolean;
    /** called by the close button, a click outside and the Escape key */
    onClose?: (event: MouseEvent | KeyboardEvent) => void;
    closeLabel?: string;
    className?: string;
    zIndex?: number;
    children: ReactNode;
  }
>;

export type DialogHeader = PolymorphicComponent<'h2', TextProps>;

export type DialogContent = PolymorphicComponent<'p', TextProps>;

export type DialogFooter = PolymorphicComponent<'footer', SystemProps>;

declare const Dialog: Component<DialogProps> & {
  Header: DialogHeader;
  Content: DialogContent;
  Footer: DialogFooter;
};

export default Dialog;
