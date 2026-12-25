import type { ComponentPropsWithRef } from 'react';
import type { Component, Size } from '../shared/types';

export type SpinnerProps = Pick<ComponentPropsWithRef<'span'>, 'ref'> & {
  size?: Size;
  color?: string;
};

declare const Spinner: Component<SpinnerProps>;

export default Spinner;
