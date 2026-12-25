import React from 'react';
import type theme from '@kramaui/tokens';

import type { CSSObject, FlattenSimpleInterpolation } from 'styled-components';

import type {
  Borders,
  Colors,
  Elevations,
  Flex,
  FontWeights,
  Layout,
  Overflows,
  Spacing,
  Typography,
} from './index';

export type SystemProps = {
  as?: React.ElementType | React.FC | string;
  spacing?: string;
  stroke?: string;
  fill?: string;
  children?: React.ReactNode;
} & Borders &
  Colors &
  Elevations &
  Flex &
  FontWeights &
  Layout &
  Overflows &
  Spacing &
  Typography;

export type DesignTokens = typeof theme;

// The part of the `@kramaui/react` theme that the style props read. Declared here
// because `@kramaui/react` depends on this package.
type ThemeTokens = DesignTokens & { baseFont: { family: string } };

export type Generator =
  | CSSObject
  | TemplateStringsArray
  | (string | CSSObject)[]
  | FlattenSimpleInterpolation;

export interface GeneratorProps {
  props: SystemProps & { theme?: { yoga: ThemeTokens } };
  prop: SystemKeys | SystemKeys[];
  cssProperty: string | string[];
  getter?:
    | ((componentProps: SystemValues) => DesignTokens)
    | (() => DesignTokens)
    | (() => object)
    | (() => SystemProps);
  transform?: (value: string | number) => void;
}

export type SystemValues = Omit<SystemProps, 'as' | 'children'>;
export type ComposeProps = (props: SystemValues) => Generator;

type SystemKeys = keyof SystemValues;
