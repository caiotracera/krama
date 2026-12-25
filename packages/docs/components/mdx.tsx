import defaultComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { LiveExample } from './live-example';
import { Platform, Platforms } from './platforms';

export const mdxComponents = {
  ...defaultComponents,
  LiveExample,
  Platform,
  Platforms,
} satisfies MDXComponents;
