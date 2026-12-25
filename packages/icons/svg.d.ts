declare module '*.svg' {
  import type { ComponentType, SVGProps } from 'react';

  const module: ComponentType<SVGProps<SVGSVGElement>>;
  export default module;
}
