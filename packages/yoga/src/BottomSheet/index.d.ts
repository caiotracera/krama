import type {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogProps,
} from '../Dialog';
import type { Component } from '../shared/types';

export type BottomSheetProps = DialogProps;

declare const BottomSheet: Component<BottomSheetProps> & {
  Header: DialogHeader;
  Content: DialogContent;
  Footer: DialogFooter;
};

export default BottomSheet;
