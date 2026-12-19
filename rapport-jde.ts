import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { randomBytes } from 'node:crypto';
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, run, artifact, evidenceSlug } from './results';
import cases from './docs/cas.json';

function escape(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
const labels = {
  passed: 'Réussi',
  failed: 'Échec',
  timedOut: 'Délai dépassé',
  skipped: 'Ignoré',
  interrupted: 'Interrompu',
  blocked: 'Bloqué',
};
type Status = keyof typeof labels;

/** First line of an error, without URLs (the sign-in link carries tokens) or ANSI colours. */
function cause(message = '') {
  const line = message.replace(/\u001b\[[0-9;]*m/g, '').split('\n').find(l => l.trim()) || '';
  return line.replace(/https?:\/\/\S+/g, '[URL]').slice(0, 300);
}

// Write one standalone HTML file per test, linking to the original evidence.
export default class RapportJDE implements Reporter {
  onEnd() {
    // A nested run only supplies evidence to its parent control.
    if (!process.argv.includes('--list') && !run.startsWith('audit_')) require('./tools/report.cjs').summarize(true);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const slug = evidenceSlug(test.title);
    const id = test.title.split(/\s/)[0];
    const item = (cases as { id: string; expected: string }[]).find(c => c.id === id);
    // Playwright can expose the same annotation on the test and on the result: keep each once.
    const notes = [...test.annotations, ...result.annotations]
      .filter((a, i, all) => all.findIndex(b => b.type === a.type && b.description === a.description) === i);
    const skip = notes.filter(a => a.type === 'skip').map(a => a.description || '').join(' ');
    const status: Status = result.status === 'skipped' && skip.startsWith('BLOCKED') ? 'blocked' : result.status;
    const date = result.startTime;
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 19)
      .replace('T', '_')
      .replace(/[-:]/g, '');
    const file = artifact(
      'Reports',
      slug + '_' + local + '_' + randomBytes(3).toString('hex') + '.html',
    );
    const base = slug + '_' + run;
    // Keep the Playwright trace of a failure next to the other evidence.
    const trace = result.attachments.find(a => a.name === 'trace' && a.path && existsSync(a.path));
    if (trace?.path) copyFileSync(trace.path, artifact('Traces', base + '.zip'));
    const links: string[] = [];
    for (const [dir, filename, label] of [
      ['Videos', base + '.webm', 'Voir la vidéo'],
      ...Object.keys(labels).map((s) => [
        'Screenshots',
        base + '_' + s + '.png',
        'Voir la capture',
      ]),
      ['Traces', base + '.zip', 'Voir la trace'],
    ]) {
      if (existsSync(join(root, dir, filename)))
        links.push(
          '<a href="../' + dir + '/' + filename + '">' + label + '</a>',
        );
    }
    const errors =
      result.status === 'skipped'
        ? escape(skip || 'Ignoré')
        : result.errors.length
        ? (test.title.startsWith('PROBE055') &&
           result.errors.some(e => e.message?.includes('QA_EXPECTED_FAILURE_055'))
            ? 'QA_EXPECTED_FAILURE_055'
            : escape(cause(result.errors[0].message)))
        : '';
    const observed = notes.filter(a => a.type === 'observed').map(a => escape(a.description || '')).join(' · ');
    const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(test.title)} | ${labels[status]}</title>
<style>body{background:#eef3f7;color:#16334c;font:16px/1.55 system-ui;margin:6vw auto;max-width:760px;padding:16px}main{background:white;border-top:5px solid #006b72;padding:5%;border-radius:10px}h1{font-size:24px}small{letter-spacing:1px}b{color:${status === 'passed' ? '#00674d' : status === 'blocked' || status === 'skipped' ? '#8a5a00' : '#9a3412'}}a{display:inline-block;background:#16466a;color:white;text-decoration:none;padding:9px 16px;border-radius:6px;margin:8px 10px 0 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff1ee;padding:14px}dt{font-weight:600;margin-top:10px}dd{margin:0}</style>
<main data-child="${run.startsWith('audit_') ? 1 : 0}" data-duration="${result.duration}" data-start="${date.toISOString()}"><small>JD EDWARDS ENTERPRISEONE &nbsp; / &nbsp; PLAYWRIGHT</small><h1>${escape(test.title)}</h1>
<b>${labels[status]}</b> &nbsp; · &nbsp; ${(result.duration / 1000).toFixed(2)} s
<p>Début le ${date.toLocaleString('fr-CA')}</p><dl>${item ? '<dt>Résultat attendu</dt><dd class="expected">' + escape(item.expected) + '</dd>' : ''}${observed ? '<dt>Résultat observé</dt><dd class="observed">' + observed + '</dd>' : ''}</dl>${errors ? '<pre>' + errors + '</pre>' : ''}${links.join('')}</main></html>`;
    writeFileSync(file, html, { flag: 'wx' });
    console.log('[Rapport] ' + file);
  }
}
