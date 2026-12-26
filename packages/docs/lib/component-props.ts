import fs from 'node:fs';
import path from 'node:path';
import {
  builtinResolvers,
  type Documentation,
  makeFsImporter,
  type PropDescriptor,
  type PropTypeDescriptor,
  parse,
} from 'react-docgen';

const LIBRARY = path.resolve(process.cwd(), '../yoga/src');

export type Platform = 'web' | 'native';

export type ComponentProp = {
  name: string;
  type: string;
  defaultValue: string;
  required: boolean;
  description: string;
};

const oneLine = (text = '') => text.replace(/\s+/g, ' ').trim();

const typeName = (type?: PropTypeDescriptor): string => {
  if (!type) return '';
  const { name, value, raw } = type;

  switch (name) {
    case 'enum':
      return Array.isArray(value)
        ? value.map(option => option.value).join(' | ')
        : oneLine(String(value));
    case 'union':
      return Array.isArray(value)
        ? value.map(typeName).join(' | ')
        : oneLine(raw);
    case 'arrayOf':
      return `${typeName(value as PropTypeDescriptor)}[]`;
    case 'shape':
    case 'exact':
      return typeof value === 'object'
        ? `{ ${Object.entries(value as Record<string, PropTypeDescriptor>)
            .map(([key, field]) => `${key}: ${typeName(field)}`)
            .join(', ')} }`
        : name;
    case 'custom':
      // Inline validators have no readable name.
      return raw && !/=>|function/.test(raw) ? raw : name;
    default:
      return name;
  }
};

/** The type of a prop in a TypeScript component, as it is in the source. */
const tsTypeName = (type: PropDescriptor['tsType']) =>
  type && oneLine('raw' in type ? type.raw : type.name).replace(/^React\./, '');

const parseSource = (source: string, file: string): Documentation[] => {
  try {
    return parse(source, {
      filename: file,
      // Follows the types that a component imports.
      importer: makeFsImporter(),
      resolver: new builtinResolvers.FindAllDefinitionsResolver(),
      babelOptions: { babelrc: false, configFile: false },
    });
  } catch (error) {
    if (
      (error as { code?: string }).code === 'ERR_REACTDOCGEN_MISSING_DEFINITION'
    ) {
      return [];
    }
    throw error;
  }
};

/**
 * The files where a component can be: its own folder first, because others can
 * reuse its name, then the rest, because PlanCard is in the folder of Card.
 */
const sourceFiles = (name: string, platform: Platform) => {
  const other = platform === 'web' ? 'native' : 'web';
  const isOwn = (file: string) => file.startsWith(`${name}${path.sep}`);

  return fs
    .readdirSync(LIBRARY, { recursive: true, encoding: 'utf8' })
    .filter(
      file =>
        /\.[jt]sx$/.test(file) &&
        !file.includes('.test.') &&
        !file.split(path.sep).includes(other),
    )
    .sort((a, b) => Number(isOwn(b)) - Number(isOwn(a)) || (a < b ? -1 : 1))
    .map(file => path.join(LIBRARY, file));
};

/**
 * Reads the props of a component, such as `Button.Icon`, from its `propTypes` or
 * TypeScript types and the prop comments. Throws when the component does not
 * exist, so that a page never shows an empty table by mistake.
 */
export const getComponentProps = (
  component: string,
  platform: Platform,
): { file: string; props: ComponentProp[] } => {
  const [name] = component.split('.');

  for (const file of sourceFiles(name, platform)) {
    const source = fs.readFileSync(file, 'utf8');
    const match =
      source.includes(name) &&
      parseSource(source, file).find(
        ({ displayName }) => displayName === component,
      );

    if (match) {
      return {
        file,
        props: Object.entries(match.props ?? {}).map(([prop, details]) => ({
          name: prop,
          type: tsTypeName(details.tsType) || typeName(details.type),
          defaultValue: oneLine(String(details.defaultValue?.value ?? '')),
          required: Boolean(details.required),
          description: oneLine(details.description),
        })),
      };
    }
  }

  throw new Error(`No ${platform} component named ${component} was found.`);
};
