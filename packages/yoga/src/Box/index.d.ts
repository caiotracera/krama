import type { PolymorphicComponent, SystemProps } from '../shared/types';

export type BoxProps = SystemProps;

declare const Box: PolymorphicComponent<'div', BoxProps>;

export default Box;
