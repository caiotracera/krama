const webTest = name => `import React from 'react';
import { render } from '@testing-library/react';

import { ${name} } from '../..';

describe('<${name} />', () => {
  it('should match snapshot', () => {
    const { container } = render(<${name}>text</${name}>);

    expect(container).toMatchSnapshot();
  });

  it('should pass the ref and classes to the element', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(<${name} ref={ref} className="mine" />);

    expect(ref.current).toBe(container.firstChild);
    expect(ref.current).toHaveClass('mine');
  });
});
`;

const nativeTest = name => `import React from 'react';
import { render } from '@testing-library/react-native';

import { ThemeProvider, ${name} } from '../..';

describe('<${name} />', () => {
  it('should match snapshot', () => {
    const { toJSON } = render(
      <ThemeProvider>
        <${name} />
      </ThemeProvider>,
    );

    expect(toJSON()).toMatchSnapshot();
  });
});
`;

module.exports = { webTest, nativeTest };
