const fs = require('node:fs');
const path = require('node:path');
const cases = require('../docs/cas.json');
const root = path.resolve(__dirname, '../Test_Results');
const reports = path.join(root, 'Reports');
const output = path.join(root, 'index.html');
const bilan = path.resolve(__dirname, '../docs/results.md');
const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const envFile = path.resolve(__dirname, '../.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

// Status labels written by rapport-jde.ts, grouped into the dashboard categories.
const FAIL = ['Échec', 'Délai dépassé', 'Interrompu'];
const category = s => s === 'Réussi' ? 'PASS' : FAIL.includes(s) ? 'FAIL' : s === 'Ignoré' ? 'SKIP'
  : s === 'Bloqué' ? 'BLOCKED' : 'NON EXÉCUTÉ';
const signatures = { png: '89504e470d0a1a0a', webm: '1a45dfa3', zip: '504b0304' };

// Validate the actual relative links, including the file format and case identifier.
function validMedia(href, id) {
  const match = /^\.\.\/(Screenshots|Videos|Traces)\/([\w-]+)\.(png|webm|zip)$/.exec(href);
  if (!match || !match[2].startsWith(id + '_')) return false;
  const expected = { Screenshots: 'png', Videos: 'webm', Traces: 'zip' }[match[1]];
  if (match[3] !== expected) return false;
  const target = path.resolve(reports, href);
  if (!fs.existsSync(target) || fs.statSync(target).size <= 64) return false;
  const fd = fs.openSync(target, 'r');
  try {
    const signature = signatures[expected];
    const bytes = Buffer.alloc(signature.length / 2);
    fs.readSync(fd, bytes);
    return bytes.toString('hex') === signature;
  } finally {
    fs.closeSync(fd);
  }
}

/** Environment shown on the dashboard: host only, never the tokenised sign-in link. */
function environment() {
  try { return new URL(process.env.JDE_ENTRY_URL || process.env.JDE_URL).host + ' · Chromium'; }
  catch { return 'Non configuré'; }
}

function summarize(save) {
  const latest = new Map();
  let links = 0, errors = 0, count = 0;
  const history = [];
  for (const file of fs.existsSync(reports) ? fs.readdirSync(reports) : []) {
    if (!file.endsWith('.html')) continue;
    count++;
    const id = file.split('_')[0];
    const source = path.join(reports, file);
    const html = fs.readFileSync(source, 'utf8');
    const status = html.match(/<b>([^<]+)<\/b>/)?.[1];
    const duration = Number(html.match(/data-duration="(\d+)"/)?.[1] || 0);
    const start = html.match(/data-start="([^"]+)"/)?.[1];
    const cause = html.match(/<pre>([\s\S]*?)<\/pre>/)?.[1] || '';
    const observed = html.match(/<dd class="observed">([\s\S]*?)<\/dd>/)?.[1] || '';
    const media = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    links += media.length;
    const child = id === 'PROBE055' || html.includes('data-child="1"');
    const n = +id.slice(2);
    const requiresMedia = child || n <= 50 || [53, 54, 61, 62].includes(n);
    // A valid PNG from another execution is still the wrong evidence.
    const stems = media.map(h => path.basename(h).replace(/(?:_(?:passed|failed|skipped|timedOut|interrupted|blocked)\.png|\.webm|\.zip)$/, ''));
    const slug = file.replace(/_\d{8}_\d{6}_[a-f0-9]{6}\.html$/, '');
    const valid = new Set(stems).size <= 1 && stems.every(stem => stem.startsWith(slug + '_')) &&
      media.every(h => validMedia(h, id)) &&
      (!requiresMedia || status !== 'Réussi' ||
        (media.some(h => h.endsWith('.png')) && media.some(h => h.endsWith('.webm'))));
    if (!status || !valid) {
      errors++;
      console.error(id, 'Rapport ou preuve à vérifier');
    }
    const time = start ? Date.parse(start) : fs.statSync(source).mtimeMs;
    const link = '<a href="Reports/' + encodeURIComponent(file) + '">' + escape(id) + '</a>';
    const icons = media.map(h => '<a class="m" href="' + h.slice(1) + '">' +
      (h.endsWith('.webm') ? 'Vidéo' : h.endsWith('.zip') ? 'Trace' : 'Capture') + '</a>').join(' ');
    const detail = '<td>' + link + '</td><td>' + new Date(time).toLocaleString('fr-CA') +
      '</td><td><span class="s ' + category(status).replace(' ', '') + '">' + escape(status || 'Inconnu') + '</span></td><td>' +
      (duration / 1000).toFixed(1) + ' s</td><td>' + (valid ? icons || '—' : 'Anomalie') + '</td>';
    history.push({ time, row: '<tr>' + detail + '<td>' + (child ? 'Auxiliaire' : 'Principal') + '</td></tr>' });
    // Child processes used by controls must never replace an official result.
    if (!child && (!latest.has(id) || latest.get(id).time < time))
      latest.set(id, { time, detail, status, duration, cause, observed });
  }

  // Statistics are computed from the latest official report of each catalogue case.
  const totals = { PASS: 0, FAIL: 0, SKIP: 0, BLOCKED: 0, 'NON EXÉCUTÉ': 0 };
  const modules = new Map();
  let duration = 0, last = 0;
  const rows = cases.map(c => {
    const item = latest.get(c.id);
    const cat = category(item?.status);
    totals[cat]++;
    if (item) { duration += item.duration; last = Math.max(last, item.time); }
    const m = modules.get(c.module) || { PASS: 0, FAIL: 0, SKIP: 0, BLOCKED: 0, 'NON EXÉCUTÉ': 0, total: 0 };
    m[cat]++; m.total++;
    modules.set(c.module, m);
    const result = item?.observed || (cat === 'PASS' ? 'Conforme à l’attendu' : '');
    return '<tr data-cat="' + cat + '">' + (item?.detail || '<td>' + c.id + '</td><td>—</td><td><span class="s NONEXÉCUTÉ">Absent</span></td><td>—</td><td>—</td>') +
      '<td><b>' + escape(c.module) + '</b> · ' + escape(c.title) + '<br><small>' + escape(c.app) + '</small></td>' +
      '<td>' + escape(c.expected) + '</td><td>' + (item?.cause ? '<span class="cause">' + item.cause + '</span>' : result) + '</td></tr>';
  });
  const executed = totals.PASS + totals.FAIL;
  const rate = executed ? (100 * totals.PASS / executed).toFixed(1) + ' %' : '—';
  const minutes = Math.floor(duration / 60000) + ' min ' + String(Math.round(duration / 1000) % 60).padStart(2, '0') + ' s';
  const date = last ? new Date(last).toLocaleString('fr-CA') : '—';
  const summary = Object.entries(totals).map(([name, n]) => n + ' ' + name).join(' · ');
  console.log(count, 'rapports,', links, 'liens,', errors, 'anomalies.', summary);
  const stats = { total: cases.length, executed, ...totals, rate, minutes, date, env: environment(), modules };

  if (save) {
    fs.mkdirSync(root, { recursive: true });
    const card = (label, value, cls = '') => '<div class="card ' + cls + '"><span>' + label + '</span><strong>' + value + '</strong></div>';
    const bar = m => ['PASS', 'FAIL', 'SKIP', 'BLOCKED', 'NON EXÉCUTÉ'].map(k => m[k] ?
      '<i class="' + k.replace(' ', '') + '" style="width:' + (100 * m[k] / m.total) + '%" title="' + k + ' ' + m[k] + '"></i>' : '').join('');
    const moduleRows = [...modules].map(([name, m]) => '<tr><td>' + escape(name) + '</td><td>' + m.total + '</td><td>' + m.PASS +
      '</td><td>' + m.FAIL + '</td><td>' + m.SKIP + '</td><td>' + m.BLOCKED + '</td><td>' + m['NON EXÉCUTÉ'] +
      '</td><td><div class="bar">' + bar(m) + '</div></td></tr>').join('');
    const table = '<table><thead><tr><th>Cas</th><th>Exécution</th><th>Statut</th><th>Durée</th><th>Preuves</th>';
    fs.writeFileSync(output, '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Suivi JD Edwards</title>' +
      '<style>body{font:16px system-ui;color:#18354c;margin:4% auto;max-width:1280px;padding:0 16px}td,th{padding:.6em;text-align:left;vertical-align:top}th{background:#124760;color:white}table{border-collapse:collapse;width:100%;margin-bottom:2em}tr:nth-child(even){background:#edf5f6}a{color:#00605c}' +
      'small{color:#4a6478}.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:1.5em 0}.card{background:white;border-top:5px solid #006b72;border-radius:10px;padding:14px;box-shadow:0 1px 3px #0002}.card span{display:block;font-size:13px;color:#4a6478}.card strong{font-size:26px}' +
      '.card.PASS{border-color:#00674d}.card.FAIL{border-color:#9a3412}.card.SKIP,.card.BLOCKED{border-color:#8a5a00}.card.NONEXÉCUTÉ{border-color:#7b8794}' +
      '.s{display:inline-block;padding:2px 10px;border-radius:12px;color:white;font-size:14px;white-space:nowrap}.s.PASS{background:#00674d}.s.FAIL{background:#9a3412}.s.SKIP{background:#6b7280}.s.BLOCKED{background:#8a5a00}.s.NONEXÉCUTÉ{background:#7b8794}' +
      '.bar{display:flex;height:14px;width:220px;border-radius:7px;overflow:hidden;background:#dde7ec}.bar i{display:block}.bar .PASS{background:#00674d}.bar .FAIL{background:#9a3412}.bar .SKIP{background:#6b7280}.bar .BLOCKED{background:#c28a12}.bar .NONEXÉCUTÉ{background:#b7c3cc}' +
      '.filters button{background:#16466a;color:white;border:0;border-radius:6px;padding:8px 14px;margin:0 8px 8px 0;cursor:pointer}.filters button.on{background:#006b72;outline:3px solid #9fd3d6}.m{white-space:nowrap}.cause{color:#9a3412}</style>' +
      '<h1>JD Edwards EnterpriseOne · Dernier rapport par cas</h1><h2>' + summary + '</h2>' +
      '<div class="cards">' + card('Cas de test', stats.total) + card('Exécutés', executed) + card('PASS', totals.PASS, 'PASS') +
      card('FAIL', totals.FAIL, 'FAIL') + card('SKIP', totals.SKIP, 'SKIP') + card('BLOCKED', totals.BLOCKED, 'BLOCKED') +
      card('Non exécutés', totals['NON EXÉCUTÉ'], 'NONEXÉCUTÉ') + card('Taux de réussite', rate) + card('Durée totale', minutes) +
      card('Dernière exécution', '<small>' + date + '</small>') + card('Environnement', '<small>' + escape(stats.env) + '</small>') + '</div>' +
      '<p>Statistiques calculées à partir du dernier rapport officiel de chaque cas, toutes campagnes confondues. Taux de réussite = PASS / (PASS + FAIL). ' +
      errors + ' anomalie(s) de rapport ou de preuve. Données privées. <a href="Playwright/">Rapports Playwright natifs</a></p>' +
      '<h2>Résultats par module</h2><table><thead><tr><th>Module</th><th>Cas</th><th>PASS</th><th>FAIL</th><th>SKIP</th><th>BLOCKED</th><th>Non exécutés</th><th>Répartition</th></tr></thead><tbody>' + moduleRows + '</tbody></table>' +
      '<h2>Résultats individuels</h2><div class="filters">' + ['Tous', 'PASS', 'FAIL', 'SKIP', 'BLOCKED', 'NON EXÉCUTÉ'].map((f, i) =>
        '<button' + (i ? '' : ' class="on"') + ' data-f="' + f + '">' + f + '</button>').join('') + '</div>' + table +
      '<th>Scénario</th><th>Résultat attendu</th><th>Observé ou cause</th></tr></thead><tbody id="cases">' + rows.join('') + '</tbody></table><h2>Historique complet</h2>' +
      table + '<th>Exécution</th></tr></thead><tbody>' + history.sort((a, b) => b.time - a.time).map(x => x.row).join('') +
      '</tbody></table><script>document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.toggle("on",x===b));' +
      'document.querySelectorAll("#cases tr").forEach(r=>r.hidden=b.dataset.f!=="Tous"&&r.dataset.cat!==b.dataset.f)})</script></html>');
    writeBilan(stats, latest);
  }
  return errors || !count ? 1 : 0;
}

/** Aggregated results for the README: no media path, no ERP record, no URL. */
function writeBilan(stats, latest) {
  const lines = [
    '# Résultats réels / Actual results', '',
    'Fichier généré par `npm run report` à partir des derniers rapports officiels de `Test_Results/Reports`. Ne pas modifier à la main.',
    'Generated by `npm run report` from the latest official reports in `Test_Results/Reports`. Do not edit by hand.', '',
    '| Indicateur / Indicator | Résultat réel / Actual |', '|---|---:|',
    '| Cas de test prévus / Planned cases | ' + stats.total + ' |',
    '| Cas exécutés (PASS + FAIL) / Executed | ' + stats.executed + ' |',
    '| PASS | ' + stats.PASS + ' |', '| FAIL | ' + stats.FAIL + ' |', '| SKIP | ' + stats.SKIP + ' |',
    '| BLOCKED | ' + stats.BLOCKED + ' |', '| Non exécutés / Not run | ' + stats['NON EXÉCUTÉ'] + ' |',
    '| Taux de réussite / Pass rate | ' + stats.rate + ' |', '| Durée cumulée / Total duration | ' + stats.minutes + ' |',
    '| Dernière exécution / Last run | ' + stats.date + ' |', '| Environnement / Environment | ' + stats.env + ' |', '',
    '## Par module / By module', '', '| Module | Cas | PASS | FAIL | SKIP | BLOCKED | Non exécutés |', '|---|---:|---:|---:|---:|---:|---:|',
    ...[...stats.modules].map(([name, m]) => '| ' + name + ' | ' + m.total + ' | ' + m.PASS + ' | ' + m.FAIL + ' | ' + m.SKIP + ' | ' + m.BLOCKED + ' | ' + m['NON EXÉCUTÉ'] + ' |'),
    '', '## Dernier statut par cas / Latest status per case', '', '| ID | Module | Titre / Title | Statut / Status |', '|---|---|---|---|',
    ...cases.map(c => '| ' + c.id + ' | ' + c.module + ' | ' + c.title + ' | ' + category(latest.get(c.id)?.status) + ' |'), '',
  ];
  fs.writeFileSync(bilan, lines.join('\n'));
}

module.exports = { summarize };
if (require.main === module) {
  const check = process.argv.includes('--check');
  process.exitCode = summarize(!check);
  if (!check && process.platform === 'win32' && !process.argv.includes('--build'))
    require('node:child_process').spawn('explorer.exe', [output], { detached: true, stdio: 'ignore' }).unref();
}
