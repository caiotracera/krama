import type { ChangeEventHandler, CSSProperties, ReactNode } from 'react';
import type { Component, PropsOf, PropsWithoutRefOf } from '../shared/types';

export type RadioGroupProps = PropsWithoutRefOf<
  'div',
  {
    name?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    selectedValue?: string | number;
    small?: boolean;
    full?: boolean;
    children?: ReactNode;
    style?: CSSProperties;
  }
>;

export type RadioGroupButtonProps = PropsOf<
  'input',
  {
    children: string | number;
    value?: string | number;
  }
>;

export type RadioGroupRadioProps = PropsOf<
  'input',
  {
    className?: string;
    disabled?: boolean;
    style?: CSSProperties;
    value?: string | number;
  }
>;

declare const RadioGroup: Component<RadioGroupProps> & {
  Button: Component<RadioGroupButtonProps>;
  Radio: Component<RadioGroupRadioProps>;
};

export default RadioGroup;
