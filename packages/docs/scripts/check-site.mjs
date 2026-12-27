/**
 * Opens every page of the built site in a browser and fails on what the build
 * does not catch: a live example that throws, any other error in the console,
 * an empty table, and a broken internal link.
 *
 * Usage: node scripts/check-site.mjs [address...], after `yarn build`.
 * It needs Google Chrome, or CHROME_PATH with the path of another Chromium.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { chromium } from '@playwright/test';

const OUT = path.resolve(import.meta.dirname, '../out');
const TYPES = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
};

/** The file that a static host serves for an address, if there is one. */
const fileOf = address => {
  const file = path.join(OUT, decodeURIComponent(address));

  return [file, path.join(file, 'index.html')].find(
    candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
  );
};

const addresses = fs
  .readdirSync(OUT, { recursive: true })
  .filter(file => path.basename(file) === 'index.html')
  .map(file => `/${path.dirname(file)}/`.replace('/./', '/'))
  .filter(address => !address.startsWith('/_') && address !== '/404/');

const selected = process.argv.slice(2);
const pages = selected.length
  ? selected.map(address => `${address.replace(/\/$/, '')}/`)
  : addresses.sort();

if (!pages.length) throw new Error('No page was found. Build the site first.');

const server = http.createServer((request, response) => {
  const file = fileOf(new URL(request.url, 'http://localhost').pathname);

  if (!file) return response.writeHead(404).end();

  response.setHeader(
    'Content-Type',
    TYPES[path.extname(file)] ?? 'application/octet-stream',
  );
  return fs.createReadStream(file).pipe(response);
});
await new Promise(resolve => server.listen(0, resolve));
const origin = `http://localhost:${server.address().port}`;

const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: 'chrome' },
);
const context = await browser.newContext();

// The images of some examples are on other sites, which may be down.
await context.route(
  url => url.origin !== origin,
  route => route.abort(),
);

const problems = [];
const links = [];
const idsOf = new Map();
let examples = 0;

const check = async address => {
  const report = problem => problems.push(`${address} ${problem}`);
  const page = await context.newPage();

  page.on('pageerror', error => report(`error: ${error.message}`));
  page.on('console', message => {
    const { url } = message.location();
    const isOtherSite = url && !url.startsWith(origin);

    if (message.type() === 'error' && !isOtherSite) {
      report(`console: ${message.text()}`);
    }
  });

  await page.goto(origin + address);
  // An example shows its result, or its error, some time after it loads.
  await page
    .waitForFunction(
      () =>
        !document.querySelector('[data-loading]') &&
        [...document.querySelectorAll('.live-example')].every(
          example =>
            example.querySelector('.example-canvas')?.hasChildNodes() ||
            example.querySelector('.example-error'),
        ),
      undefined,
      { timeout: 15_000 },
    )
    .catch(() => report('has an example that shows nothing'));

  const found = await page.evaluate(() => {
    const texts = selector =>
      [...document.querySelectorAll(selector)].map(node => node.textContent);

    return {
      examples: document.querySelectorAll('.live-example').length,
      errors: texts('.example-error'),
      emptyTables: [...document.querySelectorAll('article table')].filter(
        table => !table.querySelector('tbody td'),
      ).length,
      ids: [...document.querySelectorAll('[id]')].map(({ id }) => id),
      // The links inside the examples are sample data.
      links: [...document.querySelectorAll('a[href]')]
        .filter(link => !link.closest('.example-preview'))
        .map(({ href }) => href),
    };
  });
  await page.close();

  examples += found.examples;
  for (const error of found.errors) report(`example: ${error}`);
  if (found.emptyTables) report('has an empty table');
  idsOf.set(address, new Set(found.ids));
  links.push(
    ...[...new Set(found.links)]
      .filter(link => link.startsWith(`${origin}/`))
      .map(link => ({ from: address, to: new URL(link) })),
  );
};

const queue = [...pages];
await Promise.all(
  Array.from({ length: Math.min(4, os.availableParallelism()) }, async () => {
    while (queue.length) await check(queue.shift());
  }),
);

await browser.close();
server.close();

for (const { from, to } of links) {
  const address = `${to.pathname.replace(/\/$/, '')}/`;
  const id = decodeURIComponent(to.hash.slice(1));

  if (!fileOf(to.pathname)) {
    problems.push(`${from} links to ${to.pathname}, which does not exist`);
  } else if (id && idsOf.has(address) && !idsOf.get(address).has(id)) {
    problems.push(`${from} links to ${address}#${id}, which has no such id`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problems in ${pages.length} pages.`);
  process.exit(1);
}

console.log(
  `${pages.length} pages, ${examples} examples and ${links.length} links are fine.`,
);
