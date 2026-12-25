import { getElevation, generator } from '../theme';
import type { GeneratorProps } from '../types';

const elevation = (props: GeneratorProps['props']) =>
  generator({
    props,
    prop: ['boxShadow', 'bs', 'elevation'],
    cssProperty: 'boxShadow',
    getter: getElevation,
  });

export { elevation };
