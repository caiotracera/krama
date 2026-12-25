/* eslint-disable no-bitwise, react/forbid-foreign-prop-types -- TypeScript flags, and test-only access */
/**
 * The public types are written by hand in the `index.d.ts` of each component.
 * This compares them with the components and their `propTypes`.
 */
import React from 'react';
import path from 'path';
import { checkPropTypes, resetWarningCache } from 'prop-types';
import ts from 'typescript';

import * as library from './index.ts';

// `withTheme` drops the propTypes of the component it wraps.
jest.mock('styled-components', () => {
  const styled = jest.requireActual('styled-components');

  return { ...styled, __esModule: true, withTheme: component => component };
});

const entry = path.join(__dirname, 'index.ts');
const config = path.join(__dirname, '../../../tsconfig.json');
const { options } = ts.parseJsonConfigFileContent(
  { ...ts.readConfigFile(config, ts.sys.readFile).config, files: [entry] },
  ts.sys,
  path.dirname(config),
);
const program = ts.createProgram([entry], { ...options, noEmit: true });
const checker = program.getTypeChecker();
const source = program.getSourceFile(entry);

const typeOf = symbol => checker.getTypeOfSymbolAtLocation(symbol, source);
const names = object => Object.keys(object).filter(name => /^[A-Z]/.test(name));

const domProps = tag => {
  const element = checker
    .getJsxIntrinsicTagNamesAt(source)
    .find(({ name }) => name === tag);

  return element && typeOf(element);
};

/** Finds a prop, also among those of the element a component renders. */
const findProp = (signature, name) => {
  const own = checker
    .getPropertiesOfType(typeOf(signature.getParameters()[0]))
    .find(prop => prop.name === name);

  if (own) return own;

  const tag = signature.getTypeParameters()?.[0].getDefault()?.value;

  return tag && domProps(tag)?.getProperty(name);
};

/** Values of a type that a propType can be called with. */
const samplesOf = type =>
  (type.isUnion() ? type.types : [type]).flatMap(member => {
    if (member.isLiteral()) return [member.value];
    if (member.flags & ts.TypeFlags.String) return ['any text'];
    if (member.flags & ts.TypeFlags.Number) return [1];
    if (member.flags & ts.TypeFlags.BooleanLiteral) return [false];

    return [];
  });

/** Props that a propType looks at besides its own. */
const context = {
  Skeleton: { type: 'text' },
  Stepper: {
    children: ['First', 'Second'].map(label => (
      <library.Stepper.Step key={label} label={label} />
    )),
  },
};

/** Whether prop-types takes the value without a warning. */
const accepts = (propType, name, value, props) => {
  const warn = jest.spyOn(console, 'error').mockImplementation(() => {});

  jest.spyOn(console, 'warn').mockImplementation(() => {});
  resetWarningCache();
  checkPropTypes(
    { [name]: propType },
    { ...props, [name]: value },
    'prop',
    'Component',
  );

  const accepted = !warn.mock.calls.length;

  jest.restoreAllMocks();

  return accepted;
};

const problemsOf = (label, component, type) => {
  const signature = type.getCallSignatures()[0];

  if (!signature) return ['is not typed as a component'];

  const { propTypes = {} } = component.type ?? component;

  return Object.entries(propTypes).flatMap(([name, propType]) => {
    const prop = findProp(signature, name);

    if (!prop) return [`${name} is missing`];

    const problems = [];
    const optional = Boolean(prop.flags & ts.SymbolFlags.Optional);

    if (
      optional !==
      (accepts(propType, name) ||
        accepts(propType, name, undefined, context[label]))
    ) {
      problems.push(`${name} should be ${optional ? 'required' : 'optional'}`);
    }

    samplesOf(typeOf(prop))
      .filter(value => !accepts(propType, name, value, context[label]))
      .forEach(value => problems.push(`${name} should not accept ${value}`));

    return problems;
  });
};

const components = checker
  .getExportsOfModule(checker.getSymbolAtLocation(source))
  .filter(({ name }) => /^[A-Z]/.test(name) && library[name])
  .flatMap(symbol => {
    const component = library[symbol.name];
    const type = typeOf(symbol);

    return [
      [symbol.name, component, type],
      ...names(component).map(name => {
        const child = type.getProperty(name);

        return [
          `${symbol.name}.${name}`,
          component[name],
          child && typeOf(child),
        ];
      }),
    ];
  });

describe('Public types', () => {
  it('should cover every exported component', () => {
    expect(components.length).toBeGreaterThan(names(library).length);
  });

  it.each(components)('should match %s', (label, component, type) => {
    expect(
      type ? problemsOf(label, component, type) : ['is not typed'],
    ).toEqual([]);
  });
});
