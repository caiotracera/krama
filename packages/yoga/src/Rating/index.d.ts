import type {
  Component,
  IconComponent,
  PropsWithoutRefOf,
} from '../shared/types';

export type RatingProps = Omit<
  PropsWithoutRefOf<
    'div',
    {
      value?: number;
      icon?: {
        type?: IconComponent;
        /** up to 24 */
        size?: number;
      };
      max?: number;
      readOnly?: boolean;
      /** called with the clicked rating */
      onRate?: (rating: number) => void;
    }
  >,
  'children' | 'onClick'
>;

declare const Rating: Component<RatingProps>;

export default Rating;
