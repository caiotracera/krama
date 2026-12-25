import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { basePath } from './shared';

const docs = defineDocs({
  dir: 'content',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: '/' });

/** The markdown copy of a page, without the base path. */
export const markdownUrl = (pageUrl: string) => `/llms.mdx${pageUrl}.md`;

export const docsLlms = llms(source, {
  renderPage: async page =>
    [
      `# ${page.data.title}`,
      page.data.description,
      await page.data.getText('processed'),
    ]
      .filter(Boolean)
      .join('\n\n'),
  // The markdown copies are served under /llms.mdx.
  renderUrl: ({ url }) =>
    basePath + (/^\/.*\.(md|txt)$/.test(url) ? `/llms.mdx${url}` : url),
});

/** Responds with `llms.txt`, `llms-full.txt` or the markdown copy of a page. */
export const serveMarkdown = async (path: string) =>
  (await docsLlms.serve(path)) ?? new Response(null, { status: 404 });
