import path from 'node:path';
import { createMDX } from 'fumadocs-mdx/next';
import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  // Writes <page>/index.html, which every static host serves.
  trailingSlash: true,
  reactStrictMode: true,
  // lib/theme.js loads it on the server, where Next.js would give it a React
  // without createContext.
  serverExternalPackages: ['styled-components'],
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
