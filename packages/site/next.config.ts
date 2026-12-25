import path from 'node:path';
import { createMDX } from 'fumadocs-mdx/next';
import type { NextConfig } from 'next';
import { basePath } from './lib/shared';

const config: NextConfig = {
  output: 'export',
  basePath,
  // Writes <page>/index.html, which every static host serves.
  trailingSlash: true,
  reactStrictMode: true,
  turbopack: {
    // The live examples import the library from its source, in ../.
    root: path.resolve(import.meta.dirname, '../..'),
    rules: {
      '*.svg': {
        // Same output as plugins/svgr-plugin.js, which builds the packages.
        loaders: [{ loader: '@svgr/webpack', options: { svgo: false } }],
        as: '*.js',
      },
    },
  },
};

export default createMDX()(config);
