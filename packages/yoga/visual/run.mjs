/**
 * Compares the Web components with the saved images, and axe with the saved
 * problems. Fonts and antialiasing depend on the machine, so the browser always
 * runs in the Docker image of the installed Playwright version.
 * Usage: yarn test:visual [Playwright options], see README.md.
 */
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

import buildPage from './build.mjs';

const { version } = createRequire(import.meta.url)(
  '@playwright/test/package.json',
);
const root = path.join(import.meta.dirname, '../../..');

await buildPage(path.join(import.meta.dirname, '.output/page'));

const { error, status } = spawnSync(
  'docker',
  [
    'run',
    '--rm',
    '--init',
    '--ipc=host',
    // The page needs nothing from outside, and this proves it.
    '--network=none',
    // ARM machines draw slightly different pixels.
    '--platform=linux/amd64',
    // On Linux, the new images belong to who runs this instead of root.
    ...(process.getuid
      ? [`--user=${process.getuid()}:${process.getgid()}`]
      : []),
    '--env=HOME=/tmp',
    ...(process.env.CI ? ['--env=CI'] : []),
    `--volume=${root}:/krama`,
    '--workdir=/krama/packages/yoga/visual',
    `mcr.microsoft.com/playwright:v${version}-noble`,
    'node',
    '/krama/node_modules/@playwright/test/cli.js',
    'test',
    ...process.argv.slice(2),
  ],
  { stdio: 'inherit' },
);

if (error) {
  console.error(`Could not run Docker, is it installed? ${error.message}`);
}

process.exitCode = status ?? 1;
