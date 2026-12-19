const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
// Inventory of the files meant for GitHub: no local secret, private key, bearer token or URL credential.
const root = path.resolve(__dirname, '..');
const envFile = path.join(root, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);
const secrets = ['JDE_PASSWORD', 'JDE_USER', 'JDE_URL', 'AIS_URL'].map(k => process.env[k]).filter(x => x && x.length >= 6);
const skip = ['.git', 'node_modules', 'Test_Results', '.private-archive', '.vscode', '.idea', '.explore'];
const files = [];
function inspect(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.includes(item.name) || item.name.startsWith('.env')) continue;
    const file = path.join(dir, item.name);
    if (dir === root && item.isDirectory() && item.name.startsWith('.') &&
        require('node:child_process').spawnSync('git', ['check-ignore', '-q', '--', item.name + '/'], { cwd: root }).status === 0) continue;
    assert(!item.isSymbolicLink(), file);
    if (item.isDirectory()) { inspect(file); continue; }
    assert(/\.(?:ts|cjs|json|md|cmd|yml|env|gitignore)$/.test(item.name), 'Unexpected file type: ' + file);
    assert(fs.statSync(file).size < 1024 ** 2, file);
    const text = fs.readFileSync(file, 'utf8');
    assert(!secrets.some(x => text.includes(x)), 'Local credential found in ' + item.name);
    assert(!/-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----|Bearer [A-Za-z0-9._-]{24,}|https?:\/\/[^/\s]+:[^/\s]+@/.test(text), file);
    files.push(path.relative(root, file));
  }
}
inspect(root);
console.log(files.length, 'source files checked. Review metadata and free text manually before publication.');
