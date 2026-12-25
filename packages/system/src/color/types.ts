import type { colors } from '@kramaui/tokens';

type ColorsValues = typeof colors | string;

export type Colors = {
  backgroundColor?: ColorsValues;
  bg?: ColorsValues;
  bgColor?: ColorsValues;
};
