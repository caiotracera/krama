import type {
  ColorVariant,
  PolymorphicComponent,
  SystemProps,
} from '../shared/types';

type FontSize =
  | 'xxsmall'
  | 'xsmall'
  | 'small'
  | 'medium'
  | 'large'
  | 'xlarge'
  | 'xxlarge'
  | 'xxxlarge'
  | 'huge';

export type TextProps = Omit<SystemProps, 'fontSize'> & {
  inverted?: boolean;
  /** truncates the text after this number of lines */
  numberOfLines?: number;
  /** @deprecated use `color` instead */
  variant?: Exclude<ColorVariant, 'dark'>;
  /** @deprecated use `fontSize` instead */
  size?: FontSize;
  fontSize?: FontSize;
  light?: boolean;
  bold?: boolean;
};

type TextComponent<Element extends 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5'> =
  PolymorphicComponent<Element, TextProps>;

declare const Text: TextComponent<'p'> & {
  Display1: TextComponent<'p'>;
  Display2: TextComponent<'p'>;
  Display3: TextComponent<'p'>;
  Display4: TextComponent<'p'>;
  DisplayNumber: TextComponent<'p'>;
  H1: TextComponent<'h1'>;
  H2: TextComponent<'h2'>;
  H3: TextComponent<'h3'>;
  H4: TextComponent<'h4'>;
  H5: TextComponent<'h5'>;
  Body1: TextComponent<'p'>;
  Body2: TextComponent<'p'>;
  Caption: TextComponent<'p'>;
  Overline: TextComponent<'p'>;
  SectionTitle: TextComponent<'p'>;
  SmallestException: TextComponent<'p'>;
  /** @deprecated */
  Small: TextComponent<'p'>;
  /** @deprecated */
  Tiny: TextComponent<'p'>;
  /** @deprecated */
  Light: TextComponent<'p'>;
  /** @deprecated */
  Regular: TextComponent<'p'>;
  /** @deprecated */
  Medium: TextComponent<'p'>;
  /** @deprecated */
  Bold: TextComponent<'p'>;
  /** @deprecated */
  Black: TextComponent<'p'>;
};

export default Text;
