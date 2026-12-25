import type { ReactNode } from 'react';
import type {
  Component,
  IconType,
  PropsWithoutRefOf,
  SystemProps,
} from '../shared/types';

export type HeaderProps = PropsWithoutRefOf<
  'header',
  SystemProps & {
    /** address opened by the logo */
    link?: string;
    children?: ReactNode;
    /** replaces the Krama logo */
    logo?: IconType;
  }
>;

declare const Header: Component<HeaderProps>;

export default Header;
