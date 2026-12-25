import type {
  ChangeEventHandler,
  CSSProperties,
  MouseEventHandler,
  ReactNode,
} from 'react';
import type { Component, PropsWithoutRefOf } from '../shared/types';

export type CheckboxProps = PropsWithoutRefOf<
  'input',
  {
    label?: ReactNode;
    helper?: string;
    value?: string;
    checked?: boolean;
    disabled?: boolean;
    inverted?: boolean;
    error?: string;
    indeterminate?: boolean;
    style?: CSSProperties;
    className?: string;
    ariaLabel?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onClick?: MouseEventHandler<HTMLInputElement>;
  }
>;

export type CheckboxSwitchProps = PropsWithoutRefOf<
  'label',
  {
    checked?: boolean;
    disabled?: boolean;
    onChange?: ChangeEventHandler<HTMLInputElement>;
  }
>;

declare const Checkbox: Component<CheckboxProps> & {
  Switch: Component<CheckboxSwitchProps>;
};

export default Checkbox;
