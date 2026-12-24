const test = (name, type = 'web') => `import React from 'react';
import { render } from '@testing-library/react${
  type === 'native' ? '-native' : ''
}';

import { ThemeProvider, ${name} } from '../..';

describe('<${name} />', () => {
  it('should match snapshot', () => {
    const { ${type === 'native' ? 'toJSON' : 'container'} } = render(
      <ThemeProvider>
        <${name} />
      </ThemeProvider>,
    );

    expect(${type === 'native' ? 'toJSON()' : 'container'}).toMatchSnapshot();
  });
});
`;

module.exports = test;
