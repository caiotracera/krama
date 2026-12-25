import type { ComponentPropsWithRef, ReactNode } from 'react';
import type {
  Component,
  IconNode,
  PolymorphicComponent,
} from '../shared/types';

export type MenuProps = {
  children: ReactNode;
  /** opens on hover instead of on click */
  onMouseHover?: boolean;
};

export type MenuActionProps = {
  children: ReactNode;
};

export type MenuListProps = Pick<ComponentPropsWithRef<'ul'>, 'ref'> & {
  children: ReactNode;
  align?: 'start' | 'center' | 'end';
  alignOffset?: number;
  side?: 'top' | 'right' | 'bottom' | 'left';
  sideOffset?: number;
  zIndex?: string | number;
};

export type MenuItemProps = {
  icon?: IconNode;
  children: ReactNode;
  /** renders the item as a link */
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  active?: boolean;
  iconColor?: string;
  iconSize?: string;
};

declare const Menu: Component<MenuProps> & {
  Action: Component<MenuActionProps>;
  List: Component<MenuListProps>;
  Item: PolymorphicComponent<'li', MenuItemProps>;
};

export default Menu;
