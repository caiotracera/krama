import { docsLlms, serveMarkdown } from '@/lib/source';

export const revalidate = false;
export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: RouteContext<'/llms.mdx/[...path]'>,
) {
  return serveMarkdown(`/${(await params).path.join('/')}`);
}

export async function generateStaticParams() {
  const files = await docsLlms.files();

  return files
    .filter(file => file.endsWith('.md'))
    .map(file => ({ path: decodeURI(file).slice(1).split('/') }));
}
