import { defineConfig } from 'fumadocs-mdx/config';
import { rehypeLiveExample } from './lib/rehype-live-example';
import { remarkPropsTable } from './lib/remark-props-table';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkPropsTable],
    // First, to read the code before it is highlighted.
    rehypePlugins: plugins => [rehypeLiveExample, ...plugins],
  },
});
