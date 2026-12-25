import type { Element, Root } from 'hast';
import type {
  MdxJsxAttribute,
  MdxJsxFlowElementHast,
} from 'mdast-util-mdx-jsx';
import type { Transformer } from 'unified';
import { SKIP, visit } from 'unist-util-visit';

const attribute = (name: string, value: string | null): MdxJsxAttribute => ({
  type: 'mdxJsxAttribute',
  name,
  value,
});

/**
 * Wraps the code blocks marked as `live` in `<LiveExample>`. The highlighted
 * code stays inside it, to show until the example runs in the browser.
 *
 * - ```jsx live: the code is one JSX element.
 * - ```jsx live noInline: the code calls `render()`, for examples with state.
 */
export const rehypeLiveExample = (): Transformer<Root, Root> => tree => {
  visit(tree, 'element', (pre, index, parent) => {
    const [child] = pre.children;

    if (
      pre.tagName !== 'pre' ||
      child?.type !== 'element' ||
      child.tagName !== 'code' ||
      !parent ||
      index === undefined
    ) {
      return undefined;
    }

    const flags = String(child.data?.meta ?? '').split(/\s+/);

    if (!flags.includes('live')) return undefined;

    const code = child.children
      .map(node => (node.type === 'text' ? node.value : ''))
      .join('')
      .trim();
    const attributes = [attribute('code', code)];

    if (flags.includes('noInline'))
      attributes.push(attribute('noInline', null));

    const example: MdxJsxFlowElementHast = {
      type: 'mdxJsxFlowElement',
      name: 'LiveExample',
      attributes,
      children: [pre as Element],
    };

    parent.children[index] = example;
    return SKIP;
  });
};
