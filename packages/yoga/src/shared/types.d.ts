import type {
  ComponentPropsWithRef,
  ElementType,
  ReactElement,
  ReactNode,
} from 'react';
import type {
  Borders,
  Colors,
  Elevations,
  Flex,
  FontWeights,
  Layout,
  Overflows,
  Spacing,
  Typography,
} from '@kramaui/system';

/** Style props accepted by components built on `@kramaui/system`. */
export type SystemProps = Borders &
  Colors &
  Elevations &
  Flex &
  FontWeights &
  Layout &
  Overflows &
  Spacing &
  Typography;

/** `Own` props plus the props of `Element`. `Own` wins when both have a name. */
export type PropsOf<Element extends ElementType, Own> = Own &
  Omit<ComponentPropsWithRef<Element>, keyof Own>;

/** Like `PropsOf`, for components that do not forward a ref. */
export type PropsWithoutRefOf<Element extends ElementType, Own> = Omit<
  PropsOf<Element, Own>,
  'ref'
>;

export interface Component<Props> {
  (props: Props): ReactElement | null;
  displayName?: string;
}

/** A component that renders `Default`, or the element or component in `as`. */
export interface PolymorphicComponent<Default extends ElementType, Own> {
  <Element extends ElementType = Default>(
    props: Own & { as?: Element } & Omit<
        ComponentPropsWithRef<Element>,
        keyof Own | 'as'
      >,
  ): ReactElement | null;
  displayName?: string;
}

/** An icon component, such as the ones in `@kramaui/icons`. */
export type IconType = ElementType;

/** An icon component. HTML tag names are not accepted. */
export type IconComponent = Exclude<ElementType, string>;

/** An icon given as a component or as an element. */
export type IconNode = IconType | ReactNode;

export type SizeToken =
  | 'xxxsmall'
  | 'xxsmall'
  | 'xsmall'
  | 'small'
  | 'medium'
  | 'large'
  | 'xlarge'
  | 'xxlarge'
  | 'xxxlarge'
  | 'huge'
  | 'xhuge';

/** A spacing token, or any CSS size. */
export type Size = SizeToken | (string & Record<never, never>) | number;

export type ColorVariant =
  | 'primary'
  | 'secondary'
  | 'vibin'
  | 'hope'
  | 'energy'
  | 'relax'
  | 'peace'
  | 'verve'
  | 'uplift'
  | 'deepPurple'
  | 'stamina'
  | 'dark'
  | 'medium'
  | 'deep'
  | 'light'
  | 'clear'
  | 'white';

export type Breakpoint =
  | 'xxs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | 'xxl'
  | 'xxxl';

/** A value per breakpoint, for props such as `md` and `md-start`. */
export type BreakpointProps<Value> = {
  [Key in Breakpoint | `${Breakpoint}-start`]?: Value;
};
