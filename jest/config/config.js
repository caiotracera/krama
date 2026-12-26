const { nativeInstalled } = require('./labnative');

// The native tests need the dependencies of packages/labnative, which Web work
// does not install.
if (!nativeInstalled) {
  console.warn(
    'Skipping the native tests. To include them, run "yarn install:native".',
  );
}

module.exports = {
  projects: [
    ...(nativeInstalled ? ['<rootDir>/jest/config/native.js'] : []),
    '<rootDir>/jest/config/helpers.js',
    '<rootDir>/jest/config/system.js',
    '<rootDir>/jest/config/web.js',
  ],
  collectCoverageFrom: [
    '<rootDir>/packages/**/*.{js,jsx,ts,tsx}',
    '!<rootDir>/packages/**/index.{js,native.js,ts}',
    '!<rootDir>/packages/**/*.test.{js,jsx,ts,tsx}',
    '!<rootDir>/packages/**/babel.config.js',
    '!<rootDir>/**/node_modules/**',
    '!<rootDir>/packages/labnative/**',
    '!<rootDir>/packages/docs/**',
    '!<rootDir>/packages/yoga/visual/**',
  ],
  rootDir: '../../',
};
