const componentIndex = (name, type = name) => `import ${name} from './${type}';

export default ${name};
`;

const webIndex = (name, type = name) => `import ${name} from './${type}';

export type { ${name}Props } from './${type}';

export default ${name};
`;

const webComponent = name => {
  const styles = `${name[0].toLowerCase()}${name.slice(1)}Styles`;

  return `import React from 'react';
import { cva } from 'class-variance-authority';

export type ${name}Props = {
  children?: React.ReactNode;
  /** Classes added to the component */
  className?: string;
};

type Props = ${name}Props &
  Omit<React.ComponentPropsWithoutRef<'div'>, keyof ${name}Props>;

const ${styles} = cva('krama:font-base');

const ${name} = React.forwardRef<HTMLDivElement, Props>(
  ({ className, ...rest }, ref) => (
    <div ref={ref} className={${styles}({ className })} {...rest} />
  ),
);

${name}.displayName = '${name}';

export default ${name};
`;
};

const nativeComponent = name => `import React from 'react';
import styled from 'styled-components';

const Styled${name} = styled.Text\`
  \${({
    theme: {
      yoga: {
        components: { ${name.toLowerCase()} },
      },
    },
  }) => \`\`}
\`;

const ${name} = props => <Styled${name} {...props} />;

${name}.propTypes = {};

export default ${name};
`;

module.exports = {
  componentIndex,
  webIndex,
  webComponent,
  nativeComponent,
};
