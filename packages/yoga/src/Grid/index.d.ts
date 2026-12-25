import type {
  Breakpoint,
  BreakpointProps,
  PolymorphicComponent,
} from '../shared/types';

export type ContainerProps = {
  /** takes the full width instead of the grid width */
  fluid?: boolean;
};

export type ColProps = BreakpointProps<number> & {
  /** breakpoints where the column is hidden */
  hide?: Breakpoint[];
};

export type HideProps = BreakpointProps<boolean>;

declare const Container: PolymorphicComponent<'div', ContainerProps>;

declare const Row: PolymorphicComponent<'div', unknown>;

declare const Col: PolymorphicComponent<'div', ColProps>;

declare const Hide: PolymorphicComponent<'div', HideProps>;

export { Container, Row, Col, Hide };
