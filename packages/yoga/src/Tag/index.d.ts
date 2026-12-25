import type { ReactNode } from 'react';
import type {
  IconComponent,
  PolymorphicComponent,
  SystemProps,
} from '../shared/types';

export type TagProps = SystemProps & {
  variant?: '' | 'success' | 'informative' | 'attention';
  children: ReactNode;
  small?: boolean;
  ellipsis?: boolean;
};

export type TagInformativeProps = Omit<TagProps, 'variant'> & {
  variant?: 'neutral' | 'success' | 'informative' | 'attention';
  icon?: IconComponent;
};

declare const Tag: PolymorphicComponent<'div', TagProps> & {
  Informative: PolymorphicComponent<'div', TagInformativeProps>;
};

export default Tag;
