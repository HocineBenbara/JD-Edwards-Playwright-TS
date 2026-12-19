const { existsSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require('@playwright/test');
// Checks the local prerequisites without opening EnterpriseOne.
const envFile = join(__dirname, '..', '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);
const browser = existsSync(chromium.executablePath());
console.log('Chromium', browser ? 'OK' : 'absent : npx playwright install chromium');
const auto = !!process.env.JDE_AUTO_LANGUAGE?.trim();
for (const [group, keys] of [
  ['TC001–TC005 (formulaire)', ['JDE_URL']],
  ['Connexion ' + (auto ? 'automatique' : 'par identifiants'), auto ? ['JDE_URL'] : ['JDE_URL', 'JDE_USER', 'JDE_PASSWORD']],
]) {
  const missing = keys.filter(key => !process.env[key]?.trim());
  console.log(group, missing.length ? 'À renseigner ' + missing.join(', ') : 'Variables présentes');
}
console.log('Écritures ERP', process.env.JDE_ALLOW_MUTATIONS === 'true' ? 'AUTORISÉES (bac à sable uniquement)' : 'désactivées');
if (!browser || !process.env.JDE_URL?.trim()) process.exitCode = 1;
