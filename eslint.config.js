const { fixupPluginRules } = require('@eslint/compat');
const js = require('@eslint/js');
const importX = require('eslint-plugin-import-x');
const jsxA11y = require('eslint-plugin-jsx-a11y');
const prettier = require('eslint-plugin-prettier');
const react = require('eslint-plugin-react');
const reactHooks = require('eslint-plugin-react-hooks');
const globals = require('globals');
const tseslint = require('typescript-eslint');

const typescript = ['**/*.{ts,tsx}'];

module.exports = [
  {
    ignores: [
      '**/node_modules/',
      '**/dist/',
      '**/*.d.ts',
      'packages/labnative/{android,ios}/',
      'packages/labnative/metro.config.js',
      'packages/doc/{content,public,.cache}/',
    ],
  },
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node, ...globals.jest },
    },
    // These plugins still call context methods that ESLint 10 removed.
    plugins: {
      'jsx-a11y': fixupPluginRules(jsxA11y),
      prettier: fixupPluginRules(prettier),
      react: fixupPluginRules(react),
      'import-x': importX,
      'react-hooks': reactHooks,
    },
    settings: {
      react: { version: '18.2' },
      'import-x/resolver': {
        node: { extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'] },
      },
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...jsxA11y.flatConfigs.strict.rules,
      'prettier/prettier': 'error',
      'jsx-a11y/no-static-element-interactions': [
        'error',
        {
          handlers: [
            'onClick',
            'onMouseDown',
            'onMouseUp',
            'onKeyPress',
            'onKeyDown',
            'onKeyUp',
          ],
        },
      ],

      // Likely mistakes
      'array-callback-return': ['error', { allowImplicit: true }],
      'consistent-return': 'error',
      'default-case': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-alert': 'warn',
      'no-await-in-loop': 'error',
      'no-bitwise': 'error',
      'no-console': 'warn',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-loop-func': 'error',
      'no-new-func': 'error',
      'no-param-reassign': 'error',
      'no-return-assign': ['error', 'always'],
      'no-self-compare': 'error',
      'no-sequences': 'error',
      'no-shadow': 'error',
      'no-template-curly-in-string': 'error',
      'no-throw-literal': 'error',
      'no-unused-expressions': 'error',
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'no-use-before-define': 'error',
      'prefer-promise-reject-errors': 'error',
      radix: 'error',

      // Consistency
      'dot-notation': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-unneeded-ternary': 'error',
      'no-useless-concat': 'error',
      'no-useless-rename': 'error',
      'no-useless-return': 'error',
      'no-var': 'error',
      'object-shorthand': ['error', 'always', { avoidQuotes: true }],
      'one-var': ['error', 'never'],
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: ['const', 'var', 'let'], next: '*' },
        {
          blankLine: 'any',
          prev: ['const', 'var', 'let'],
          next: ['const', 'var', 'let'],
        },
        { blankLine: 'always', prev: 'directive', next: '*' },
        { blankLine: 'any', prev: 'directive', next: 'directive' },
      ],
      'prefer-const': 'error',
      'prefer-destructuring': [
        'error',
        {
          VariableDeclarator: { array: false, object: true },
          AssignmentExpression: { array: true, object: false },
        },
      ],
      'prefer-object-spread': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      'prefer-template': 'error',

      // Imports
      'import-x/export': 'error',
      'import-x/first': 'error',
      'import-x/named': 'error',
      'import-x/newline-after-import': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/no-mutable-exports': 'error',
      'import-x/no-self-import': 'error',
      'import-x/no-useless-path-segments': ['error', { commonjs: true }],
      'import-x/order': [
        'error',
        { groups: [['builtin', 'external', 'internal']] },
      ],

      // React
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/button-has-type': 'error',
      'react/destructuring-assignment': 'error',
      'react/display-name': 'off',
      'react/forbid-foreign-prop-types': ['warn', { allowInPropTypes: true }],
      'react/forbid-prop-types': 'error',
      'react/jsx-boolean-value': 'error',
      'react/jsx-curly-brace-presence': ['error', 'never'],
      'react/jsx-filename-extension': ['error', { extensions: ['.jsx'] }],
      'react/jsx-fragments': 'error',
      'react/jsx-no-bind': [
        'error',
        {
          ignoreRefs: true,
          allowArrowFunctions: true,
          ignoreDOMComponents: true,
        },
      ],
      'react/no-array-index-key': 'error',
      'react/no-danger': 'warn',
      'react/no-unused-prop-types': 'error',
      'react/no-unused-state': 'error',
      'react/prop-types': ['error', { ignore: ['theme'] }],
      'react/self-closing-comp': 'error',
      'react/style-prop-object': 'error',
      'react/void-dom-elements-no-children': 'error',
    },
  },
  ...tseslint.configs.recommended.map(config => ({
    ...config,
    files: typescript,
  })),
  {
    files: typescript,
    rules: {
      // TypeScript checks named imports, and the base rules misfire on types.
      'import-x/named': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { ignoreRestSiblings: true },
      ],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'error',
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      'react/prop-types': 'off',
      'react/jsx-filename-extension': [
        'error',
        { extensions: ['.jsx', '.tsx'] },
      ],
    },
  },
];
