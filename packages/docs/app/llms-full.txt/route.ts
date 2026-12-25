import { serveMarkdown } from '@/lib/source';

export const revalidate = false;

export const GET = () => serveMarkdown('/llms-full.txt');
