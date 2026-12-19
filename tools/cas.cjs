const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
const cases = require('../docs/cas.json');
const root = join(__dirname, '..');
const n = Number((process.argv[2] || '').toUpperCase().replace(/^TC/, ''));
if (!Number.isInteger(n) || n < 1 || n > 62) {
  for (const c of cases) console.log(c.id, c.module.padEnd(17), c.title);
  console.log('Exemple : npm run cas -- TC007');
  process.exit(0);
}
const c = cases[n - 1];
console.log(
  c.id,
  c.title,
  '\n' + c.app + '\n' + c.data + '\n' + c.steps + '\nAttendu : ' + c.expected,
);

// Use the same test and exit status from both Windows launchers.
const config = n >= 51 && n <= 60 ? ['-c', 'controles/config.ts'] : [];
const result = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test', ...config, '--grep', c.id + '\\b',
], { cwd: root, stdio: 'inherit', env: { ...process.env, JDE_HEADED: '1' } });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
