import type { DialogContent, DialogFooter, DialogProps } from '../Dialog';
import type {
  Component,
  PolymorphicComponent,
  SystemProps,
} from '../shared/types';

export type DrawerProps = DialogProps;

declare const Drawer: Component<DrawerProps> & {
  Header: PolymorphicComponent<'header', SystemProps>;
  Content: DialogContent;
  Footer: DialogFooter;
};

export default Drawer;
