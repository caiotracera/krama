import { fontWeights } from '@krama/tokens';

type FontWeightsValues = typeof fontWeights | string | number;

export type FontWeights = {
  fontWeight?: FontWeightsValues;
  fw?: FontWeightsValues;
};
