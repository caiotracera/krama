import type { ComponentPropsWithRef, CSSProperties } from 'react';
import type { InputProps } from '../Input';
import type { Component } from '../shared/types';

type AutoCompleteOwnProps = {
  className?: string;
  style?: CSSProperties;
  full?: boolean;
  options?: string[];
  /** called with the text, both when typing and when an option is selected */
  onChange?: (value: string) => void;
  /** called with the selected option */
  onSelect?: (value: string) => void;
  onClean?: (value: string) => void;
  value?: string;
  error?: string;
  openSuggestionsAriaLabel?: string;
  closeSuggestionsAriaLabel?: string;
  shouldFilterOptions?: boolean;
  highlightFirst?: boolean;
};

export type AutoCompleteProps = AutoCompleteOwnProps &
  Pick<ComponentPropsWithRef<'div'>, 'ref'> &
  Omit<InputProps, keyof AutoCompleteOwnProps | 'ref'>;

declare const AutoComplete: Component<AutoCompleteProps>;

export default AutoComplete;
