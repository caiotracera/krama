import React from 'react';
import styled from 'styled-components';
import Helmet from 'react-helmet';
import { ThemeProvider, theme } from '@krama/ui';
import { version } from '@krama/ui/package.json';

import { GlobalStyle, Home } from 'components';

import Mark from 'images/krama-mark.svg';
import Wordmark from 'images/krama-wordmark.svg';

import './styles.css';

const KramaMark = styled(Mark)`
  width: 78px;
  height: auto;

  @media (max-width: 900px) {
    width: 50px;
  }
`;

const KramaWordmark = styled(Wordmark)`
  path {
    fill: ${theme.colors.primary};
  }

  @media (max-width: 900px) {
    width: 80px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
  padding: 24px;

  @media (max-width: 900px) {
    padding: 18px;
  }
`;

const BoxWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Version = styled.a(
  ({
    theme: {
      yoga: {
        colors: { text },
      },
    },
  }) => `
  text-decoration: none;
  color: ${text.secondary};
  font-size: 16px;
`,
);

const boxes = [
  {
    title: 'guidelines',
    description:
      'Design principles, practical patterns and high quality design resources to help people create their product prototypes beautifully and efficiently.',
    href: '/guidelines/tokens/borders',
  },
  {
    title: 'components',
    description:
      'A React and React Native UI library that contains a set of high quality components that defines our interfaces.',
    href: '/components/getting-started/',
  },
  {
    title: 'system',
    description: 'The simpliest way to use our decisions on our options',
    href: '/system/getting-started/',
  },
];

const metaTitle = 'Krama • Design System';
const metaDescription =
  'Krama is Sanskrit for step-by-step progression. A React design system that grows one step at a time.';

const HomePage = () => (
  <>
    <Helmet>
      <link
        rel="icon"
        type="image/png"
        href="/yoga/favicon.png"
        sizes="32x32"
      />
      <title>{metaTitle}</title>
      <meta name="title" content={metaTitle} />
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="twitter:title" content={metaTitle} />
      <meta property="twitter:description" content={metaDescription} />
    </Helmet>
    <ThemeProvider>
      <GlobalStyle />
      <Wrapper>
        <Home.Header>
          <KramaMark />
          <Version
            href="https://github.com/caiotracera/yoga"
            rel="noopener noreferrer"
            target="_blank"
          >
            v{version}
          </Version>
        </Home.Header>
        <Home.Description>
          <Home.Title>
            Krama is Sanskrit for step-by-step progression. A React design
            system that grows one step at a time.
          </Home.Title>
          <KramaWordmark />
        </Home.Description>
        <BoxWrapper>
          {boxes.map(({ title, description, href }, index) => (
            <Home.Box
              key={title}
              number={index + 1}
              title={title}
              description={description}
              href={href}
            />
          ))}
        </BoxWrapper>
      </Wrapper>
    </ThemeProvider>
  </>
);

export default HomePage;
