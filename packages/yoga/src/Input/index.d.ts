import type { ChangeEventHandler, CSSProperties, ReactNode } from 'react';
import type { Component, PropsOf } from '../shared/types';

type InputOwnProps = {
  className?: string;
  children?: ReactNode;
  cleanable?: boolean;
  disabled?: boolean;
  error?: string;
  full?: boolean;
  helper?: string;
  label?: string;
  ariaLabel?: string;
  maxLength?: number;
  readOnly?: boolean;
  style?: CSSProperties;
  value?: string | number;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** called with an empty string by the clear button */
  onClean?: (value: string) => void;
  hideMaxLength?: boolean;
  placeholder?: string;
  rightIcon?: ReactNode;
  a11yId?: string;
  includeAriaAttributes?: boolean;
  closeAriaLabel?: string;
  leftElement?: ReactNode;
  clearButtonAriaLabel?: string;
};

export type InputProps = PropsOf<'input', InputOwnProps>;

export type InputPasswordProps = Omit<
  InputProps,
  'ref' | 'type' | 'cleanable'
> & {
  showPasswordAriaLabel?: string;
  hidePasswordAriaLabel?: string;
};

export type InputPhoneCountry = {
  name: string;
  dialCode: string;
  countryCode: string;
  format: string;
};

type InputPhoneOwnProps = {
  className?: string;
  cleanable?: boolean;
  defaultCountry?: string;
  disabled?: boolean;
  error?: string;
  full?: boolean;
  helper?: string;
  label?: string;
  readOnly?: boolean;
  value?: string;
  /** called without a country by the clear button */
  onChange?: (phoneNumber: string, country?: InputPhoneCountry) => void;
  placeholder?: string;
  countries?: string[];
  inputProps?: PropsOf<'input', unknown>;
};

/** Other props go to `react-phone-input-2`. */
export type InputPhoneProps = InputPhoneOwnProps &
  Pick<InputProps, 'ref'> & { [prop: string]: unknown };

type InputTypedProps = Omit<InputProps, 'type'>;

declare const Input: Component<InputProps> & {
  Password: Component<InputPasswordProps>;
  Email: Component<InputTypedProps>;
  Number: Component<InputTypedProps>;
  Tel: Component<InputTypedProps>;
  Phone: Component<InputPhoneProps>;
};

export default Input;
