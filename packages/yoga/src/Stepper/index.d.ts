import type { ReactElement } from 'react';
import type { Component, PropsWithoutRefOf } from '../shared/types';

export type StepperProps = PropsWithoutRefOf<
  'div',
  {
    /** `Stepper.Step` elements */
    children?: ReactElement | Array<ReactElement | ReactElement[]>;
    activeStep?: number;
    secondary?: boolean;
  }
>;

export type StepperStepProps = PropsWithoutRefOf<'div', { label: string }>;

declare const Stepper: Component<StepperProps> & {
  Step: Component<StepperStepProps>;
};

export default Stepper;
