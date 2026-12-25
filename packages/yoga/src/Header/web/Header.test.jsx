import React from 'react';
import { screen, render } from '@testing-library/react';

import { ThemeProvider, Header } from '../..';

describe('<Header />', () => {
  it('should match snapshot', () => {
    const { container } = render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    expect(container).toMatchSnapshot();
  });

  it('should have link', () => {
    const link = 'https://example.com';

    render(
      <ThemeProvider>
        <Header link={link} />
      </ThemeProvider>,
    );

    screen.getByRole('link', { href: link });
  });

  it('should show krama logo', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    screen.getByTitle('Krama Logo');
  });

  it('should show custom logo', () => {
    const CustomLogo = () => <div>Custom logo</div>;

    render(
      <ThemeProvider>
        <Header logo={CustomLogo} />
      </ThemeProvider>,
    );

    screen.getByText('Custom logo');
  });

  it('should show children', () => {
    render(
      <ThemeProvider>
        <Header>
          <p>Make wellbeing universal</p>
        </Header>
      </ThemeProvider>,
    );

    screen.getByText('Make wellbeing universal');
  });
});
