import type { ChangeEventHandler, CSSProperties } from 'react';
import type { Component, PropsOf } from '../shared/types';

export type TextAreaProps = PropsOf<
  'textarea',
  {
    className?: string;
    disabled?: boolean;
    error?: string;
    full?: boolean;
    helper?: string;
    label?: string;
    maxLength?: number;
    placeholder?: string;
    readOnly?: boolean;
    style?: CSSProperties;
    value?: string;
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  }
>;

declare const TextArea: Component<TextAreaProps>;

export default TextArea;
