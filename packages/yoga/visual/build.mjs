import { execFileSync } from 'node:child_process';
import { copyFile, readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { transform } from '@svgr/core';
import { build } from 'esbuild';

const folder = import.meta.dirname;

/** Loads the icons as components. The plugin of the builds only takes entries. */
const svgPlugin = {
  name: 'svg',
  setup: ({ onLoad }) => {
    onLoad({ filter: /\.svg$/ }, async ({ path: filePath }) => ({
      contents: await transform(
        await readFile(filePath, 'utf8'),
        { plugins: ['@svgr/plugin-jsx'] },
        { filePath },
      ),
      loader: 'jsx',
    }));
  },
};

/** Resolves the `examples` import to an object with every file of examples/. */
const examplesPlugin = {
  name: 'examples',
  setup: ({ onResolve, onLoad }) => {
    onResolve({ filter: /^examples$/ }, () => ({
      path: 'examples',
      namespace: 'examples',
    }));

    onLoad({ filter: /.*/, namespace: 'examples' }, async () => {
      const files = await readdir(path.join(folder, 'examples'));
      const names = files.map(file => path.parse(file).name).sort();

      return {
        contents: [
          ...names.map(name => `import * as ${name} from './${name}.jsx';`),
          `export default { ${names.join(', ')} };`,
        ].join('\n'),
        resolveDir: path.join(folder, 'examples'),
      };
    });
  },
};

/** Builds the test page, its fonts and the styles of the library in `outdir`. */
const buildPage = async outdir => {
  await rm(outdir, { recursive: true, force: true });
  await build({
    entryPoints: {
      page: path.join(folder, 'page.jsx'),
      fonts: path.join(folder, 'fonts.css'),
    },
    outdir,
    bundle: true,
    format: 'iife',
    target: 'es2020',
    define: { 'process.env.NODE_ENV': '"production"' },
    loader: { '.js': 'jsx', '.ttf': 'file' },
    plugins: [svgPlugin, examplesPlugin],
    logLevel: 'warning',
  });
  execFileSync(
    'pnpm',
    ['exec', 'tailwindcss', '-i', 'styles.css', '-o', `${outdir}/styles.css`],
    { cwd: path.join(folder, '..'), stdio: ['ignore', 'ignore', 'inherit'] },
  );
  await copyFile(
    path.join(folder, 'page.html'),
    path.join(outdir, 'page.html'),
  );
};

export default buildPage;
