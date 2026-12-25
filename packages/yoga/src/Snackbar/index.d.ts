import type { Component, PropsOf } from '../shared/types';

export type SnackbarProps = PropsOf<
  'div',
  {
    open?: boolean;
    message: string;
    /** called by the close button, and after `duration` */
    onClose: () => void;
    /** time in milliseconds before it closes */
    duration?: number;
    actionLabel?: string;
    hideIcon?: boolean;
    onAction?: () => void;
    variant?: 'success' | 'failure' | 'info';
    hideCloseButton?: boolean;
    ariaLabelClose?: string;
    dataTestId?: string;
  }
>;

declare const Snackbar: Component<SnackbarProps>;

export default Snackbar;
