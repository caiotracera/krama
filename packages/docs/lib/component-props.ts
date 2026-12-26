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

const parseFile = (file: string): Documentation[] => {
  try {
    return parse(fs.readFileSync(file, 'utf8'), {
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
 * Reads the props of a component, such as `Button.Icon`, from its `propTypes`,
 * or its TypeScript types, and prop comments. Throws when the component does not exist, so that a page
 * never shows an empty table by mistake.
 */
export const getComponentProps = (
  component: string,
  platform: Platform,
): { file: string; props: ComponentProp[] } => {
  const [folder] = component.split('.');
  const directory = path.join(LIBRARY, folder, platform);

  if (fs.existsSync(directory)) {
    const files = fs
      .readdirSync(directory, { recursive: true, encoding: 'utf8' })
      .filter(file => /\.[jt]sx$/.test(file) && !file.includes('.test.'))
      .sort()
      .map(file => path.join(directory, file));

    for (const file of files) {
      const match = parseFile(file).find(
        ({ displayName }) => displayName === component,
      );

      if (match) {
        return {
          file,
          props: Object.entries(match.props ?? {}).map(([name, prop]) => ({
            name,
            type: tsTypeName(prop.tsType) || typeName(prop.type),
            defaultValue: oneLine(String(prop.defaultValue?.value ?? '')),
            required: Boolean(prop.required),
            description: oneLine(prop.description),
          })),
        };
      }
    }
  }

  throw new Error(`No ${platform} component named ${component} was found.`);
};
