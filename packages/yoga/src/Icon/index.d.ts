import type {
  Component,
  IconType,
  PropsWithoutRefOf,
  Size,
  SystemProps,
} from '../shared/types';

export type IconProps = PropsWithoutRefOf<
  'svg',
  Omit<SystemProps, 'width' | 'height'> & {
    /** the icon to render, such as one from @kramaui/icons */
    as: IconType;
    fill?: string;
    stroke?: string;
    /** accessible title, needs an `ariaLabel` */
    title?: string;
    /** accessible description, needs a `title` */
    description?: string;
    ariaLabel?: string;
    width?: Size;
    height?: Size;
    size?: Size;
  }
>;

declare const Icon: Component<IconProps>;

export default Icon;
