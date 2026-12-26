import {
  markdownTable,
  replaceSource,
} from 'fumadocs-core/mdx-plugins/stringifier';
import type { PhrasingContent, Root, Table, TableCell } from 'mdast';
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx';
import type { Transformer } from 'unified';
import { visit } from 'unist-util-visit';
import { type ComponentProp, getComponentProps } from './component-props';

const HEADER = ['Prop', 'Type', 'Default', 'Required', 'Description'];

const code = (value: string): PhrasingContent[] =>
  value ? [{ type: 'inlineCode', value }] : [];

const cells = (prop: ComponentProp): PhrasingContent[][] => [
  code(prop.name),
  code(prop.type),
  code(prop.defaultValue),
  [{ type: 'text', value: prop.required ? 'yes' : 'no' }],
  [{ type: 'text', value: prop.description }],
];

const toMarkdown = (cell: PhrasingContent[]) =>
  cell
    .map(node => {
      const value = 'value' in node ? node.value.replaceAll('|', '\\|') : '';
      return node.type === 'inlineCode' ? `\`${value}\`` : value;
    })
    .join('');

const attribute = (node: MdxJsxFlowElement, name: string) => {
  const match = node.attributes.find(
    item => item.type === 'mdxJsxAttribute' && item.name === name,
  );
  return typeof match?.value === 'string' ? match.value : undefined;
};

/**
 * Replaces `<PropsTable component="Button" platform="web" />` with a table read
 * from the component source. As it runs on the markdown, the page, the search
 * index and the markdown copy all get the same table.
 */
export const remarkPropsTable = (): Transformer<Root, Root> => (tree, file) => {
  visit(tree, 'mdxJsxFlowElement', (node, index, parent) => {
    if (node.name !== 'PropsTable' || !parent || index === undefined) {
      return undefined;
    }

    const component = attribute(node, 'component');
    const platform = attribute(node, 'platform');

    if (!component || (platform !== 'web' && platform !== 'native')) {
      return file.fail(
        'PropsTable needs a component and a platform, "web" or "native".',
        node,
      );
    }

    const { props } = getComponentProps(component, platform);

    if (!props.length) {
      const value = 'This component has no props of its own.';

      parent.children[index] = {
        type: 'paragraph',
        children: [{ type: 'text', value }],
        position: node.position,
      };
      replaceSource(file, parent.children[index], value);
      return undefined;
    }

    const rows = [
      HEADER.map((value): PhrasingContent[] => [{ type: 'text', value }]),
      ...props.map(cells),
    ];
    const table: Table = {
      type: 'table',
      children: rows.map(row => ({
        type: 'tableRow',
        children: row.map(
          (children): TableCell => ({ type: 'tableCell', children }),
        ),
      })),
      position: node.position,
      data: {
        // One search result for each prop.
        structuredData: {
          contents: props.map(({ name, type, description }) => ({
            heading: undefined,
            content: [name, type, description].filter(Boolean).join(': '),
          })),
        },
      },
    };

    parent.children[index] = table;
    replaceSource(
      file,
      table,
      markdownTable(rows.map(row => row.map(toMarkdown))),
    );
    return undefined;
  });
};
