import type {
  IconComponent,
  PolymorphicComponent,
  SystemProps,
} from '../shared/types';

export type AvatarProps = SystemProps & {
  src?: string;
  /** required when `src` is set */
  alt?: string;
  /** shown when there is no `src` */
  icon?: IconComponent;
  fill?: string;
  stroke?: string;
};

declare const Avatar: PolymorphicComponent<'div', AvatarProps> & {
  Circle: PolymorphicComponent<'div', AvatarProps>;
};

export default Avatar;
