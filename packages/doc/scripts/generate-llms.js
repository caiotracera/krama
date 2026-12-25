/**
 * Writes llms.txt, llms-full.txt and one markdown file per doc page to public/.
 * Runs after `gatsby build` and reads only content/ and the component sources,
 * so it does not depend on Gatsby's data layer.
 *
 * Format: https://llmstxt.org
 */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const parseMetadata = require('gatsby-transformer-react-docgen/parse').default;
const config = require('../config');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const OUTPUT = path.join(ROOT, 'public');
const COMPONENTS = path.resolve(ROOT, '../yoga/src');

const SECTIONS = [
  ['components/getting-started', 'Getting started'],
  ['components/components', 'Components'],
  ['components/theming', 'Theming'],
  ['components', 'Helpers and assets'],
  ['guidelines', 'Design tokens'],
  ['system', 'Style props'],
];

const walk = directory =>
  fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap(entry =>
      entry.isDirectory()
        ? walk(path.join(directory, entry.name))
        : [path.join(directory, entry.name)],
    )
    .sort();

const oneLine = (text = '') => String(text).replace(/\s+/g, ' ').trim();

const cell = text => oneLine(text).replace(/\|/g, '\\|');

const code = text => (text ? `\`${cell(text)}\`` : '');

// Prop metadata, from the same parser the site uses.

const metadata = walk(COMPONENTS)
  .filter(
    file => /\.(jsx?|tsx?)$/.test(file) && !/\.test\.|\.d\.ts$/.test(file),
  )
  .flatMap(file =>
    parseMetadata(
      fs.readFileSync(file, 'utf8'),
      { absolutePath: file },
      { babelrc: false, configFile: false },
    ).map(component => ({
      ...component,
      file: path.relative(COMPONENTS, file),
    })),
  );

const typeName = type => {
  if (!type) return '';
  const { name, value, raw } = type;

  switch (name) {
    case 'enum':
      return Array.isArray(value)
        ? value.map(option => option.value).join(' | ')
        : oneLine(value);
    case 'union':
      return value.map(typeName).join(' | ');
    case 'arrayOf':
      return `${typeName(value)}[]`;
    case 'shape':
    case 'exact':
      return `{ ${Object.entries(value)
        .map(([key, field]) => `${key}: ${typeName(field)}`)
        .join(', ')} }`;
    case 'custom':
      // Inline validators have no readable name.
      return raw && !/=>|function/.test(raw) ? raw : name;
    default:
      return name;
  }
};

const propsTable = props => {
  if (!props.length) return 'This component declares no props of its own.';

  return [
    '| Prop | Type | Default | Required | Description |',
    '| --- | --- | --- | --- | --- |',
    ...props.map(
      ({ name, type, defaultValue, required, description }) =>
        `| ${[
          code(name),
          code(typeName(type)),
          code(defaultValue && defaultValue.value),
          required ? 'yes' : 'no',
          cell(
            description && typeof description === 'object'
              ? description.text
              : description,
          ),
        ].join(' | ')} |`,
    ),
  ].join('\n');
};

const componentProps = (name, platform, page) => {
  const matches = metadata.filter(
    ({ displayName, file }) =>
      displayName === name &&
      (!platform || file.split(path.sep).includes(platform)),
  );
  // Subcomponents of other components can share a name, such as Menu.
  const match =
    matches.find(({ file }) => file.startsWith(name.split('.')[0])) ||
    matches[0];

  if (!match) {
    throw new Error(`${page}: no props found for ${name} (${platform})`);
  }

  return propsTable(match.props);
};

// Pages. The URL rules mirror createPages in gatsby-node.js.

const slugOf = file =>
  [
    ...new Set(
      path
        .relative(CONTENT, file)
        .replace(/\.mdx$/, '')
        .split(path.sep)
        .filter(segment => segment !== 'index'),
    ),
  ].join('/');

const attribute = (attributes, name) =>
  (attributes.match(new RegExp(`${name}="([^"]*)"`)) || [])[1];

const platformsOf = (file, source) => {
  const platforms = ['Web', 'Native'].filter(
    platform =>
      source.includes(`<Tab title="${platform}">`) ||
      source.includes(`platform="${platform.toLowerCase()}"`) ||
      new RegExp(`from '\\./.*-${platform.toLowerCase()}\\.mdx'`).test(source),
  );

  if (platforms.length) return platforms;

  // No tabs or props table: use the entry points of the component folder.
  const [folder] = path
    .relative(path.join(CONTENT, 'components/components'), file)
    .split(path.sep);
  const component = fs
    .readdirSync(COMPONENTS)
    .find(name => name.toLowerCase() === folder);
  const has = entry =>
    component && fs.existsSync(path.join(COMPONENTS, component, entry));

  return [
    (has('index.js') || has('index.ts')) && 'Web',
    has('index.native.js') && 'Native',
  ].filter(Boolean);
};

const toMarkdown = file => {
  const page = path.relative(CONTENT, file);
  const fences = [];
  const imports = {};

  const source = matter(fs.readFileSync(file, 'utf8'))
    .content.replace(/^[ \t]*```[\s\S]*?^[ \t]*```[ \t]*$/gm, fence => {
      // Drop the live-editor flags after the language.
      fences.push(fence.replace(/^([ \t]*```\w*).*$/m, '$1'));
      return `@@FENCE${fences.length - 1}@@`;
    })
    // import and export blocks end at a blank line in MDX 1.
    .replace(
      /^(?:import|export)\s[\s\S]*?(?:\n[ \t]*\n|$(?![\s\S]))/gm,
      esm => {
        [
          ...esm.matchAll(
            /import\s+(?:(\w+)|\{([^}]*)\})\s+from\s+'(\.[^']+)'/g,
          ),
        ].forEach(([, name, names, from]) => {
          (name ? [name] : names.split(','))
            .map(local => local.trim())
            .filter(Boolean)
            .forEach(local => {
              imports[local] = path.resolve(path.dirname(file), from);
            });
        });
        return '\n';
      },
    );

  const renderElement = (element, name, attributes) => {
    if (name === 'PropsTable') {
      return componentProps(
        attribute(attributes, 'component'),
        attribute(attributes, 'platform'),
        page,
      );
    }

    if (name === 'Table') {
      const [, variable] = attributes.match(/properties=\{(\w+)\}/);

      // eslint-disable-next-line global-require, import/no-dynamic-require
      return propsTable(require(`${imports[variable]}.ts`)[variable]);
    }

    if (name === 'Tokens') {
      return `The values are the \`${attribute(
        attributes,
        'token',
      )}\` tokens in \`packages/tokens/src\`.`;
    }

    return imports[name] && imports[name].endsWith('.mdx')
      ? toMarkdown(imports[name])
      : '_The docs site shows an interactive view here._';
  };

  return source
    .replace(/^[ \t]*<Tab title="([^"]+)">[ \t]*$/gm, '## $1\n')
    .replace(/^[ \t]*<\/?(?:TabbedView|Tab|p)>[ \t]*$/gm, '')
    .replace(/<br\s*\/>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(
      /<GatsbyLink\s+to="([^"]+)">([\s\S]*?)<\/GatsbyLink>/g,
      (link, to, text) =>
        `[${text}](${path.posix.relative(
          path.posix.dirname(`/${slugOf(file)}`),
          to,
        )})`,
    )
    .replace(/^[ \t]*<([A-Z]\w*)\b([\s\S]*?)\/>[ \t]*$/gm, renderElement)
    .replace(/@@FENCE(\d+)@@/g, (placeholder, index) => fences[index])
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

const pages = walk(CONTENT)
  .filter(file => file.endsWith('.mdx'))
  .map(file => ({ file, data: matter(fs.readFileSync(file, 'utf8')).data }))
  // Files without a title are fragments, included by the page that imports
  // them. Pages with linkable: false are menu groups or redirects.
  .filter(({ data }) => data.title && data.linkable !== false)
  .map(({ file, data }) => {
    const slug = slugOf(file);
    const relative = path.relative(CONTENT, file).split(path.sep).join('/');
    const [, section] = SECTIONS.find(([prefix]) =>
      relative.startsWith(`${prefix}/`),
    );
    const platforms =
      section === 'Components'
        ? platformsOf(file, fs.readFileSync(file, 'utf8'))
        : [];

    if (section === 'Components' && !platforms.length) {
      throw new Error(`${relative}: cannot tell if it is web or native`);
    }

    const availability = platforms.length
      ? `Available on: ${platforms.join(' and ')}.`
      : '';
    const title = oneLine(data.metaTitle || data.title);
    const description = oneLine(data.metaDescription);
    const body = toMarkdown(file).replace(/^#{1,2} .*\n+/, '');

    return {
      title,
      section,
      url: `${slug}.md`,
      summary: [description.replace(/([^.])$/, '$1.'), availability]
        .filter(Boolean)
        .join(' '),
      markdown: `${[`# ${title}`, availability, body]
        .filter(Boolean)
        .join('\n\n')}\n`,
    };
  });

const heading = `# ${config.siteMetadata.title}

> React and React Native component library, design tokens and style props.
`;

const index = [
  heading,
  ...SECTIONS.map(([, section]) => {
    const links = pages
      .filter(page => page.section === section)
      .map(({ title, url, summary }) => `- [${title}](${url}): ${summary}`);

    return `## ${section}\n\n${links.join('\n')}\n`;
  }),
].join('\n');

const write = (file, content) => {
  const target = path.join(OUTPUT, file);

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

pages.forEach(({ url, markdown }) => write(url, markdown));
write('llms.txt', index);
write(
  'llms-full.txt',
  [heading, ...pages.map(({ markdown }) => markdown)].join('\n'),
);

// eslint-disable-next-line no-console
console.log(`llms.txt: ${pages.length} pages`);
