import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { Component, PropsWithoutRefOf } from '../shared/types';

type Side = 'bottom' | 'left' | 'top' | 'right';

type Alignment = 'start' | 'center' | 'end';

export type PopoverProps = PropsWithoutRefOf<
  'div',
  {
    a11yId?: string;
    children: ReactNode;
    title?: string;
    description: string;
    position?: `${Side}-${Alignment}`;
    width?: number;
    height?: number;
    zIndex?: number;
    /** opens on hover instead of on click */
    hover?: boolean;
  }
> &
  Pick<ComponentPropsWithRef<'button'>, 'ref'>;

declare const Popover: Component<PopoverProps>;

export default Popover;
