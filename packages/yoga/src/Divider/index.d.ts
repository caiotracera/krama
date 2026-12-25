import type { PolymorphicComponent } from '../shared/types';

export type DividerProps = {
  vertical?: boolean;
};

declare const Divider: PolymorphicComponent<'hr', DividerProps>;

export default Divider;
