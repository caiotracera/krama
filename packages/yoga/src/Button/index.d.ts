import type { ReactNode } from 'react';
import type { IconNode, PolymorphicComponent } from '../shared/types';

type LinkAttributes = {
  /** renders the button as a link */
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
};

export type ButtonProps = LinkAttributes & {
  children?: ReactNode;
  disabled?: boolean;
  full?: boolean;
  inverted?: boolean;
  isLoading?: boolean;
  small?: boolean;
  secondary?: boolean;
  /** an Icon from @kramaui/icons package */
  icon?: IconNode;
};

export type ButtonTextProps = Omit<ButtonProps, 'isLoading'>;

export type ButtonLinkProps = Omit<ButtonProps, 'isLoading'>;

export type ButtonIconProps = Omit<ButtonProps, 'children' | 'full'>;

declare const Button: PolymorphicComponent<'button', ButtonProps> & {
  Outline: PolymorphicComponent<'button', ButtonProps>;
  Text: PolymorphicComponent<'button', ButtonTextProps>;
  Link: PolymorphicComponent<'button', ButtonLinkProps>;
  Icon: PolymorphicComponent<'button', ButtonIconProps>;
};

export default Button;
