import type { ReactElement } from 'react';
import type {
  Component,
  IconType,
  PropsOf,
  SystemProps,
} from '../shared/types';

export type BannerButton = {
  label: string;
  action: () => void;
};

export type BannerProps = PropsOf<
  'div',
  SystemProps & {
    icon?: IconType;
    variant?: 'success' | 'informative' | 'attention';
    message: string | ReactElement;
    primaryButton?: BannerButton;
    /** needs a `primaryButton` */
    secondaryButton?: BannerButton;
  }
>;

declare const Banner: Component<BannerProps>;

export default Banner;
