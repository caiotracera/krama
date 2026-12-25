import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { PanResponder } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { ThemeProvider } from '../..';
import Rating from '.';

describe('<Rating />', () => {
  describe('Snapshots', () => {
    it('should match snapshot with Rating', () => {
      const { toJSON } = render(
        <ThemeProvider>
          <Rating />
        </ThemeProvider>,
      );

      expect(toJSON()).toMatchSnapshot();
    });

    it('should match snapshot when it is not readOnly', () => {
      const { toJSON } = render(
        <ThemeProvider>
          <Rating readOnly={false} />
        </ThemeProvider>,
      );

      expect(toJSON()).toMatchSnapshot();
    });

    it('should match snapshot with different values', () => {
      const { toJSON } = render(
        <ThemeProvider>
          <Rating value={0} />
          <Rating value={0.5} />

          <Rating value={1} />
          <Rating value={1.1} />
          <Rating value={1.2} />
          <Rating value={1.3} />
          <Rating value={1.4} />
          <Rating value={1.5} />
          <Rating value={1.6} />
          <Rating value={1.7} />
          <Rating value={1.8} />
          <Rating value={1.9} />

          <Rating value={2} />
          <Rating value={2.5} />
          <Rating value={3} />
          <Rating value={3.5} />
          <Rating value={4} />
          <Rating value={4.5} />
        </ThemeProvider>,
      );

      expect(toJSON()).toMatchSnapshot();
    });

    it('should match snapshot with different icon quantity', () => {
      const { toJSON } = render(
        <ThemeProvider>
          <Rating max={3} value={0} />
          <Rating max={3} value={0.5} />
          <Rating max={3} value={1} />
          <Rating max={3} value={1.5} />
          <Rating max={3} value={2} />
          <Rating max={3} value={2.5} />
          <Rating max={3} value={3} />
        </ThemeProvider>,
      );

      expect(toJSON()).toMatchSnapshot();
    });

    it('should match snapshot with different icon', () => {
      const CircleIcon = props => (
        <Svg {...props}>
          <Circle cx={12} cy={12} r={12} />
        </Svg>
      );

      const { toJSON } = render(
        <ThemeProvider>
          <Rating icon={{ type: CircleIcon }} value={0} />
          <Rating icon={{ type: CircleIcon }} value={1} />
          <Rating icon={{ type: CircleIcon }} value={2} />
        </ThemeProvider>,
      );

      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should call the current onRate after a gesture', () => {
    const create = jest.spyOn(PanResponder, 'create');
    const first = jest.fn();
    const second = jest.fn();
    const renderRating = onRate => (
      <ThemeProvider>
        <Rating testID="rating" readOnly={false} onRate={onRate} />
      </ThemeProvider>
    );

    const { getByTestId, rerender } = render(renderRating(first));

    fireEvent(getByTestId('rating'), 'layout', {
      nativeEvent: { layout: { x: 0, width: 100 } },
    });
    rerender(renderRating(second));

    const [gestures] = create.mock.calls.at(-1);

    act(() => gestures.onPanResponderRelease({ nativeEvent: { pageX: 60 } }));

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledWith(3);

    create.mockRestore();
  });
});
