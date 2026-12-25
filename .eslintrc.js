module.exports = {
  env: {
    jest: true,
  },
  parser: '@babel/eslint-parser',
  parserOptions: {
    babelOptions: {
      presets: ['@babel/preset-react'],
    },
  },
  plugins: ['react', 'prettier'],
  extends: ['airbnb', 'prettier', 'plugin:prettier/recommended'],
  rules: {
    'prettier/prettier': 'error',
    'import/no-cycle': 0,
    'import/no-unresolved': 0,
    'import/prefer-default-export': 0,
    'import/extensions': 0,
    'react/jsx-props-no-spreading': 'off',
    'react/prop-types': [2, { ignore: ['theme'] }],
    'react/require-default-props': 'off',
    'import/no-extraneous-dependencies': 0,
    'no-plusplus': 0,
    'no-restricted-globals': 0,
    'padding-line-between-statements': [
      2,
      { blankLine: 'always', prev: ['const', 'var', 'let'], next: '*' },
      {
        blankLine: 'any',
        prev: ['const', 'var', 'let'],
        next: ['const', 'var', 'let'],
      },
      { blankLine: 'always', prev: 'directive', next: '*' },
      { blankLine: 'any', prev: 'directive', next: 'directive' },
    ],
    'import/no-named-as-default': 0,
  },
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      parser: '@typescript-eslint/parser',
      plugins: ['@typescript-eslint'],
      extends: ['plugin:@typescript-eslint/recommended'],
      rules: {
        // TypeScript checks these; the base rules misfire on types.
        'no-undef': 'off',
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': 'error',
        'no-use-before-define': 'off',
        '@typescript-eslint/no-use-before-define': 'error',
        'no-shadow': 'off',
        '@typescript-eslint/no-shadow': 'error',
        'react/prop-types': 'off',
        'react/jsx-filename-extension': [2, { extensions: ['.jsx', '.tsx'] }],
      },
    },
  ],
  globals: {
    window: true,
    fetch: false,
    document: true,
    HTMLElement: true,
  },
};
