import type { ComponentPropsWithRef } from 'react';
import type { Component, PropsWithoutRefOf } from '../shared/types';

export type DropdownOption = {
  label?: string;
  value?: string | number;
  selected?: boolean;
};

export type DropdownProps = PropsWithoutRefOf<
  'div',
  {
    label?: string;
    disabled?: boolean;
    error?: string;
    full?: boolean;
    options: DropdownOption[];
    /** called with the selected option */
    onChange?: (option: DropdownOption) => void;
    isMaxHeight?: boolean;
  }
> &
  Pick<ComponentPropsWithRef<'input'>, 'ref'>;

declare const Dropdown: Component<DropdownProps>;

export default Dropdown;
