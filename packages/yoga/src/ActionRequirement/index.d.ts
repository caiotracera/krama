import type { ReactNode } from 'react';
import type { ButtonProps, ButtonTextProps } from '../Button';
import type { TextProps } from '../Text';
import type {
  Component,
  PolymorphicComponent,
  PropsWithoutRefOf,
} from '../shared/types';

export type ActionRequirementProps = PropsWithoutRefOf<
  'div',
  {
    title: ReactNode;
    description: string | string[];
    children?: ReactNode;
    checkable?: ReactNode;
    illustration?: ReactNode;
    list?: ReactNode;
    titleAsTextDisplay?: boolean;
    ariaLevelTitle?: number;
  }
>;

declare const ActionRequirement: Component<ActionRequirementProps> & {
  Title: PolymorphicComponent<'h1', TextProps>;
  PrimaryButton: PolymorphicComponent<'button', ButtonProps>;
  SecondaryButton: PolymorphicComponent<'button', ButtonTextProps>;
};

export default ActionRequirement;
