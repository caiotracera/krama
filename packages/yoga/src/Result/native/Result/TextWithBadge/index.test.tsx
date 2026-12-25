// Jest's Babel preset uses the classic JSX runtime, so React must be in scope;
// tsc uses react-jsx and flags it as unused.
// @ts-expect-error TS6133
import React from 'react';
import { render } from '@testing-library/react-native';
import { WellhubIcon } from '@kramaui/icons';

import { ThemeProvider } from '../../../../index';
import TextWithBadge from '.';

describe('TextWithBadge', () => {
  it('should match snapshot', () => {
    const { toJSON } = render(
      <ThemeProvider>
        <TextWithBadge badgeIcon={WellhubIcon} title="Text with badge" />
      </ThemeProvider>,
    );

    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot with long title', () => {
    const { toJSON } = render(
      <ThemeProvider>
        <TextWithBadge
          badgeIcon={WellhubIcon}
          title="This is an example of a very long title that should be truncated"
        />
      </ThemeProvider>,
    );

    expect(toJSON()).toMatchSnapshot();
  });

  it('should match snapshot without badgeIcon', () => {
    const { toJSON } = render(
      <ThemeProvider>
        <TextWithBadge badgeIcon={null} title="Title without Badge" />
      </ThemeProvider>,
    );

    expect(toJSON()).toMatchSnapshot();
  });
});
