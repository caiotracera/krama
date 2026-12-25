import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import KramaLogo from '@/components/krama-logo.svg';
import { repositoryUrl } from './shared';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: <KramaLogo role="img" aria-label="Krama" className="krama-logo" />,
  },
  githubUrl: repositoryUrl,
};
