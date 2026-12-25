module.exports = {
  testMatch: [
    '<rootDir>/packages/**/web/**/*.test.js',
    '<rootDir>/packages/**/web/**/*.test.jsx',
    '<rootDir>/packages/**/web/**/*.test.ts',
    '<rootDir>/packages/**/web/**/*.test.tsx',
    '<rootDir>/packages/yoga/**/*.test.js',
    '<rootDir>/packages/yoga/**/*.test.jsx',
    '<rootDir>/packages/yoga/**/*.test.ts',
    '<rootDir>/packages/yoga/**/*.test.tsx',
  ],
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest/setup/web.js'],
  displayName: 'web',
  moduleNameMapper: {
    '\\.svg$': '<rootDir>/jest/mock/svg.js',
    '\\.css$': '<rootDir>/jest/mock/file.js',
  },
  modulePathIgnorePatterns: ['<rootDir>/packages/[^/]+/dist/'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/native/'],
  rootDir: '../../',
};
