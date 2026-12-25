import React from 'react';
import { cva, cx } from 'class-variance-authority';

import type { PolymorphicComponent } from '../../shared/types';
import { tagBox, tagText } from './styles';
import type { TagBaseProps } from './types';

export type TagProps = TagBaseProps & {
  /** style the tag following the theme (success, informative, attention) */
  variant?: '' | 'success' | 'informative' | 'attention';
};

type Props = TagProps & { as?: React.ElementType } & Omit<
    React.ComponentPropsWithoutRef<'div'>,
    keyof TagProps
  >;

const tagBorder = cva('', {
  variants: {
    variant: {
      default: 'krama:border-elements-selection-and-icons',
      success: 'krama:border-feedback-success-dark',
      informative: 'krama:border-feedback-informative-dark',
      attention: 'krama:border-feedback-attention-dark',
    },
  },
});

/** Tags should be keywords to categorize or organize an item. */
const Tag = React.forwardRef<HTMLDivElement, Props>(
  (
    {
      as: Component = 'div',
      variant = '',
      small = false,
      ellipsis = false,
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <Component
      ref={ref}
      className={cx(
        tagBox({ small }),
        tagBorder({ variant: variant || 'default' }),
        className,
      )}
      {...rest}
    >
      <p className={tagText({ ellipsis })}>{children}</p>
    </Component>
  ),
);

Tag.displayName = 'Tag';

export default Tag as PolymorphicComponent<'div', TagProps>;
