import type { MouseEventHandler, ReactNode } from 'react';
import type { TextProps } from '../Text';
import type {
  Component,
  IconType,
  PropsWithoutRefOf,
  SystemProps,
} from '../shared/types';

export type HeadingProps = PropsWithoutRefOf<
  'header',
  SystemProps & {
    children?: ReactNode;
    noPadding?: boolean;
  }
>;

export type HeadingTitleProps = PropsWithoutRefOf<
  'h1',
  TextProps & { children: string }
>;

export type HeadingBackButtonProps = PropsWithoutRefOf<
  'div',
  { onClick: MouseEventHandler<HTMLDivElement> }
>;

export type HeadingRightButtonProps = HeadingBackButtonProps & {
  icon: IconType;
  secondary?: boolean;
};

declare const Heading: Component<HeadingProps> & {
  Title: Component<HeadingTitleProps>;
  BackButton: Component<HeadingBackButtonProps>;
  RightButton: Component<HeadingRightButtonProps>;
};

export default Heading;
