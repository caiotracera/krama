// Prepares a package's `dist` folder to be published. Runs as `prepack`.
// In the workspace the entry points are `src`, so docs, Jest and labnative work
// without a build. The published package.json, written here, points at the build.
const path = require('node:path');
const fs = require('fs-extra');

const DIST = path.resolve('dist');
const pkg = fs.readJsonSync(path.resolve('package.json'));

// npm ignores `publishConfig.directory` (Lerna reads it), so `npm publish` or
// `npm pack` run from the package folder would ship the source.
if (['pack', 'publish'].includes(process.env.npm_command)) {
  throw new Error(
    `${pkg.name} is published from dist. Use "pnpm pack:packages" or "lerna publish".`,
  );
}

const entries = {
  main: './cjs/index.js',
  module: './esm/index.js',
  types: './typings/index.d.ts',
};

if (fs.existsSync(path.join(DIST, 'cjs/index.native.js'))) {
  entries['react-native'] = './cjs/index.native.js';
}

Object.values(entries).forEach(file => {
  if (!fs.existsSync(path.join(DIST, file))) {
    throw new Error(`${pkg.name}: dist/${file} is missing, build it first.`);
  }
});

// These are about the source folder and have no meaning inside dist.
const { directory, linkDirectory, ...publishConfig } = pkg.publishConfig;
const { scripts, tsup, devDependencies, ...manifest } = pkg;

fs.writeJsonSync(
  path.join(DIST, 'package.json'),
  { ...manifest, ...entries, publishConfig },
  { spaces: 2 },
);
fs.copySync(path.resolve('README.md'), path.join(DIST, 'README.md'));
fs.copySync(path.resolve(__dirname, '../LICENSE'), path.join(DIST, 'LICENSE'));
