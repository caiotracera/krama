import type { Component } from '../shared/types';

export type SliderTooltip = {
  ribbon?: string;
  title?: string;
  description?: string;
  visible?: boolean;
  step?: number;
};

/** Other props go to `rc-slider`. */
export type SliderProps = {
  max?: number;
  maxLabel?: string | number;
  min?: number;
  minLabel?: string | number;
  snapped?: boolean;
  tooltip?: SliderTooltip[];
  /** one value for a slider, two for a range */
  values?: number[];
  step?: number | null;
  disabled?: boolean;
  className?: string;
  // Methods, so a handler can take only `number` or only `number[]`.
  onChange?(value: number | number[]): void;
  onBeforeChange?(value: number | number[]): void;
  onAfterChange?(value: number | number[]): void;
  [prop: string]: unknown;
};

declare const Slider: Component<SliderProps>;

export default Slider;
