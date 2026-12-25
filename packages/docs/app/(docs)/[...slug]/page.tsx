import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { mdxComponents } from '@/components/mdx';
import { repositoryUrl } from '@/lib/shared';
import { markdownUrl, source } from '@/lib/source';

type Props = PageProps<'/[...slug]'>;

const getPage = async ({ params }: Props) => {
  const { slug } = await params;
  return source.getPage(slug) ?? notFound();
};

export default async function Page(props: Props) {
  const page = await getPage(props);
  const { body: Content, toc } = await page.data.load();
  const markdown = markdownUrl(page.url);

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <div className="flex items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdown} />
        <ViewOptionsPopover
          markdownUrl={markdown}
          githubUrl={`${repositoryUrl}/blob/main/packages/docs/content/${page.path}`}
        />
      </div>
      <DocsBody>
        <Content components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}

export const dynamicParams = false;

export const generateStaticParams = () => source.generateParams();

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, description } = (await getPage(props)).data;

  return { title, description, openGraph: { title, description } };
}
