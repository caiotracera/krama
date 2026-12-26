import defaultComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Gallery } from './gallery';
import { LiveExample } from './live-example';
import { Platform, Platforms } from './platforms';
import { ThemeInspector } from './theme-inspector';
import { TokenTable } from './token-table';

export const mdxComponents = {
  ...defaultComponents,
  Gallery,
  LiveExample,
  Platform,
  Platforms,
  ThemeInspector,
  TokenTable,
} satisfies MDXComponents;
