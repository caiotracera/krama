import type { Theme } from '../../theme';

/** Reads a theme value from the props of a styled component. */
type ThemeReader<Value> = ((props: { theme?: unknown }) => Value) &
  (Value extends object
    ? { readonly [Key in keyof Value]: ThemeReader<Value[Key]> }
    : unknown);

/** Use it in a styled component, such as `${theme.spacing.small}px`. */
declare const theme: ThemeReader<Theme>;

export default theme;
