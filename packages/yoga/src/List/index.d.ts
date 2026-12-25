import type { PolymorphicComponent } from '../shared/types';

export type ListProps = {
  horizontal?: boolean;
  divided?: boolean;
};

declare const List: PolymorphicComponent<'ul', ListProps> & {
  Item: PolymorphicComponent<'li', unknown>;
  LinkItem: PolymorphicComponent<'a', unknown>;
};

export default List;
