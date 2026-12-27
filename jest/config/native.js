const { nativeInstalled } = require('./labnative');

if (!nativeInstalled) {
  throw new Error(
    'The native tests need the packages/labnative dependencies. Run "pnpm install:native" first.',
  );
}

module.exports = {
  testMatch: [
    '<rootDir>/packages/**/native/**/*.test.js',
    '<rootDir>/packages/**/native/**/*.test.jsx',
    '<rootDir>/packages/**/native/**/*.test.ts',
    '<rootDir>/packages/**/native/**/*.test.tsx',
  ],
  transform: { '^.+\\.jsx?$': 'babel-jest' },
  displayName: 'native',
  preset: '<rootDir>/packages/labnative/node_modules/react-native',
  setupFilesAfterEnv: ['<rootDir>/jest/setup/native.js'],
  moduleDirectories: [
    '<rootDir>/node_modules',
    // Before labnative, which has old published copies of the icons.
    '<rootDir>/packages/yoga/node_modules',
    '<rootDir>/packages/labnative/node_modules',
  ],
  moduleNameMapper: {
    'styled-components': require.resolve(
      'styled-components/native/dist/styled-components.native.cjs',
    ),
    '\\.svg$': '<rootDir>/jest/mock/svg.native.js',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!@react-native-picker/picker|@ptomasroos/react-native-multi-slider|react-native|@react-native).+\\.js$',
  ],
  modulePathIgnorePatterns: ['<rootDir>/packages/[^/]+/dist/'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  rootDir: '../../',
};
