import React from 'react';
import { render, screen } from '@testing-library/react';
import { Building } from '@kramaui/icons';

import { Tag } from '../..';

// How the variants look is covered by packages/yoga/visual.
describe('<Tag />', () => {
  it('should match snapshot', () => {
    const { container } = render(
      <>
        <Tag>default</Tag>
        <Tag variant="success">success</Tag>
        <Tag small>small</Tag>
        <Tag ellipsis>ellipsis</Tag>
      </>,
    );

    expect(container).toMatchSnapshot();
  });

  it('should match snapshot with informative type', () => {
    const { container } = render(
      <>
        <Tag.Informative>default</Tag.Informative>
        <Tag.Informative variant="success">success</Tag.Informative>
        <Tag.Informative small icon={Building}>
          small with icon
        </Tag.Informative>
        <Tag.Informative ellipsis>ellipsis</Tag.Informative>
      </>,
    );

    expect(container).toMatchSnapshot();
  });

  it.each([
    ['Tag', Tag],
    ['Tag.Informative', Tag.Informative],
  ])(
    'should pass the element, ref, classes and attributes in %s',
    (_, Component) => {
      const ref = React.createRef<HTMLAnchorElement>();

      render(
        <Component
          as="a"
          href="/plans"
          ref={ref}
          className="mine"
          style={{ maxWidth: 10 }}
        >
          Plans
        </Component>,
      );

      const link = screen.getByRole('link', { name: 'Plans' });

      expect(link).toBe(ref.current);
      expect(link).toHaveAttribute('href', '/plans');
      expect(link).toHaveClass('mine', 'krama:inline-flex');
      expect(link).toHaveStyle({ maxWidth: '10px' });
    },
  );
});
