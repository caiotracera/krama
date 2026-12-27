// Fails when a published package has a runtime dependency with a high or
// critical advisory. It resolves the version ranges from the npm registry, as a
// project that installs the packages does, instead of reading pnpm-lock.yaml.
const { execFileSync, spawnSync } = require('node:child_process');
const os = require('node:os');
const path = require('node:path');
const fs = require('fs-extra');

const PACKAGES = path.resolve(__dirname, '../packages');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'krama-audit-'));

try {
  const published = fs
    .readdirSync(PACKAGES)
    .map(folder => path.join(PACKAGES, folder, 'package.json'))
    .filter(file => fs.existsSync(file))
    .map(file => fs.readJsonSync(file))
    .filter(pkg => !pkg.private);

  // As workspaces, the packages resolve to each other and not to the registry.
  fs.writeJsonSync(path.join(root, 'package.json'), {
    private: true,
    workspaces: ['packages/*'],
  });
  published.forEach(({ name, version, dependencies }) => {
    fs.outputJsonSync(
      path.join(root, 'packages', path.basename(name), 'package.json'),
      { name, version, dependencies },
    );
  });

  const options = { cwd: root, stdio: 'inherit' };

  // Peer dependencies are the choice of the project that installs the packages.
  execFileSync(
    'npm',
    [
      'install',
      '--package-lock-only',
      '--ignore-scripts',
      '--legacy-peer-deps',
      '--no-audit',
      '--no-fund',
    ],
    options,
  );

  // Lower severities are printed too, but only high and critical ones fail.
  process.exitCode =
    spawnSync('npm', ['audit', '--audit-level=high'], options).status ?? 1;
} finally {
  fs.removeSync(root);
}
