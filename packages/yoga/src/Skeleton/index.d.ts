import type {
  Component,
  PropsWithoutRefOf,
  SystemProps,
} from '../shared/types';

export type SkeletonProps = PropsWithoutRefOf<
  'div',
  Omit<SystemProps, 'color'> & {
    color?: 'primary' | 'secondary';
    type: 'circular' | 'rectangular' | 'text';
    /** text style to match, only when `type` is `text` */
    variant?:
      | 'h1'
      | 'h2'
      | 'h3'
      | 'h4'
      | 'h5'
      | 'body1'
      | 'body2'
      | 'overline'
      | 'exception';
    animation?: 'pulse' | false;
  }
>;

declare const Skeleton: Component<SkeletonProps>;

export default Skeleton;
