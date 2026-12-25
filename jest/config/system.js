module.exports = {
  testMatch: [
    '<rootDir>/packages/system/**/*.test.js',
    '<rootDir>/packages/system/**/*.test.ts',
  ],
  displayName: 'system',
  modulePathIgnorePatterns: ['<rootDir>/packages/[^/]+/dist/'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  rootDir: '../../',
};
