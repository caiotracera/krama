import * as Icons from '@kramaui/icons';
import * as Illustrations from '@kramaui/illustrations';
import { markdownTable } from 'fumadocs-core/mdx-plugins/stringifier';
import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { getTokenRows, getValueColumns, type TokenGroup } from './token-table';

const docs = defineDocs({
  dir: 'content',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: '/' });

const GALLERIES: Record<string, object> = {
  FlagsIcons: Icons.FlagsIcons,
  UIIcons: Icons.UIIcons,
  Illustrations,
};

/** Writes the views that only the page can draw as text. */
const viewsToMarkdown = (markdown: string) =>
  markdown
    .replace(
      /^<TokenTable token="(\w+)"( theme)? \/>$/gm,
      (_view, token: TokenGroup, theme?: string) => {
        const rows = getTokenRows(token, Boolean(theme));
        const { header, cells } = getValueColumns(rows);

        return markdownTable([
          ['Name', 'Position', ...header],
          ...rows.map(({ name, position }, row) => [
            name,
            position,
            ...cells[row],
          ]),
        ]);
      },
    )
    .replace(/^<Gallery name="(\w+)" \/>$/gm, (_view, name: string) =>
      Object.keys(GALLERIES[name]).join(', '),
    )
    .replace(
      /^<ThemeInspector \/>$/gm,
      'The whole theme is built in `packages/yoga/src/Theme/theme`.',
    );

/** The markdown copy of a page. */
export const markdownUrl = (pageUrl: string) => `/llms.mdx${pageUrl}.md`;

export const docsLlms = llms(source, {
  renderPage: async page =>
    [
      `# ${page.data.title}`,
      page.data.description,
      viewsToMarkdown(await page.data.getText('processed')),
    ]
      .filter(Boolean)
      .join('\n\n'),
  // The markdown copies are served under /llms.mdx.
  renderUrl: ({ url }) =>
    /^\/.*\.(md|txt)$/.test(url) ? `/llms.mdx${url}` : url,
});

/** Responds with `llms.txt`, `llms-full.txt` or the markdown copy of a page. */
export const serveMarkdown = async (path: string) =>
  (await docsLlms.serve(path)) ?? new Response(null, { status: 404 });
