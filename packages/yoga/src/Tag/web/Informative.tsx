import React from 'react';
import { cva, cx } from 'class-variance-authority';

import type { IconComponent, PolymorphicComponent } from '../../shared/types';
import { tagBox, tagText } from './styles';
import type { TagBaseProps } from './types';

export type TagInformativeProps = TagBaseProps & {
  /** Values: neutral, success, informative, attention */
  variant?: 'neutral' | 'success' | 'informative' | 'attention';
  /** Icon reference from our library */
  icon?: IconComponent;
};

type Props = TagInformativeProps & { as?: React.ElementType } & Omit<
    React.ComponentPropsWithoutRef<'div'>,
    keyof TagInformativeProps
  >;

const tagColor = cva('', {
  variants: {
    variant: {
      neutral:
        'krama:border-feedback-neutral-light krama:bg-feedback-neutral-light',
      success:
        'krama:border-feedback-success-light krama:bg-feedback-success-light',
      informative:
        'krama:border-feedback-informative-light krama:bg-feedback-informative-light',
      attention:
        'krama:border-feedback-attention-light krama:bg-feedback-attention-light',
    },
  },
});

const tagIcon = cva('krama:mr-xxxsmall krama:fill-text-primary', {
  variants: { small: { true: 'krama:size-xsmall', false: 'krama:size-small' } },
});

/** Tags should be keywords to categorize or organize an item. */
const TagInformative = React.forwardRef<HTMLDivElement, Props>(
  (
    {
      as: Component = 'div',
      variant = 'neutral',
      icon: Icon,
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
      className={cx(tagBox({ small }), tagColor({ variant }), className)}
      {...rest}
    >
      {Icon && <Icon aria-hidden className={tagIcon({ small })} />}
      <p className={tagText({ ellipsis })}>{children}</p>
    </Component>
  ),
);

TagInformative.displayName = 'Tag.Informative';

export default TagInformative as PolymorphicComponent<
  'div',
  TagInformativeProps
>;
