import type { fontWeights } from '@kramaui/tokens';

type FontWeightsValues = typeof fontWeights | string | number;

export type FontWeights = {
  fontWeight?: FontWeightsValues;
  fw?: FontWeightsValues;
};
