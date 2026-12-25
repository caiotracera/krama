import tokens from '@kramaui/tokens';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Provider } from '@/components/provider';
import { siteDescription, siteName } from '@/lib/shared';
import './global.css';

export const metadata: Metadata = {
  title: { default: siteName, template: '%s | Krama' },
  description: siteDescription,
};

// The colors of the site come from the design tokens, see global.css.
const colors = Object.fromEntries(
  Object.entries(tokens.colors)
    .filter(([, value]) => typeof value === 'string')
    .map(([name, value]) => [`--krama-${name}`, value]),
) as CSSProperties;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" style={colors} suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
