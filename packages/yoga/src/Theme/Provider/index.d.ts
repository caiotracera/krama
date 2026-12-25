import type { ReactNode } from 'react';
import type createTheme from '../helpers/themeGenerator/themeGenerator';
import type { Component } from '../../shared/types';

export type ThemeProviderProps = {
  children: ReactNode;
  locale?: string;
  /** a theme made with `createTheme` */
  theme?: ReturnType<typeof createTheme>;
};

/** Provides the theme to every component below it. */
declare const ThemeProvider: Component<ThemeProviderProps>;

/** Loads the font of the theme from Google Fonts. */
declare const FontLoader: Component<unknown>;

export { ThemeProvider, FontLoader };
