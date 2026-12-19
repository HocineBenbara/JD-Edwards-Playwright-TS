const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../docs/cas.json');

// Read spec declarations as text. This check never opens EnterpriseOne or starts a browser.
const ids = [];
for (const dir of ['tests', 'controles']) {
  const root = path.join(__dirname, '..', dir);
  for (const name of fs.readdirSync(root).filter(name => name.endsWith('.spec.ts'))) {
    const source = fs.readFileSync(path.join(root, name), 'utf8');
    // Each case is declared once (test, blocked or writes): duplicates would be counted once here.
    for (const id of new Set([...source.matchAll(/^\s*(?:test|blocked|writes|jde)\(\s*['"](TC\d{3})\b/gm)].map(m => m[1]))) {
      const control = Number(id.slice(2)) >= 51 && Number(id.slice(2)) <= 60;
      assert.equal(dir, control ? 'controles' : 'tests', id);
      ids.push(id);
    }
  }
}
const expected = Array.from({ length: 62 }, (_, i) => 'TC' + String(i + 1).padStart(3, '0'));
assert.deepEqual(catalog.map(c => c.id), expected, 'Catalogue incomplet ou mal ordonné');
assert.deepEqual(ids.sort(), expected, 'Identifiant de test manquant ou en double');
console.log('62 cas uniques vérifiés, dont 10 contrôles.');
