import { test, type Page } from '@playwright/test';
import { readFileSync, appendFileSync } from 'node:fs';
import { E1 } from '../pages/EnterpriseOne';
import { dump, frame, OUT } from './dump';
// Runs the JSON step list given in STEPS (file path) and dumps the forms.
async function grid(page: Page, label: string) {
  const f = await frame(page);
  const out = await f.evaluate(() => {
    const vis = (e: Element) => { const r = (e as HTMLElement).getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    return [...document.querySelectorAll('input:not([id]),input[id=""]')].filter(vis).map(e => {
      const r = e.getBoundingClientRect();
      let head = '';
      for (let dy = 12; dy < 70 && !head; dy += 6) {
        const el = document.elementFromPoint(r.left + r.width / 2, r.top - dy) as HTMLElement | null;
        if (el && el.innerText && el.innerText.trim().length < 40 && el.tagName !== 'INPUT') head = el.innerText.trim().replace(/\s+/g, ' ');
      }
      const td = e.closest('td');
      return `${head} | x=${Math.round(r.left)} | ${(e as HTMLInputElement).value} | td.id=${td?.id} td.colindex=${td?.getAttribute('colindex')} | ${e.outerHTML.slice(0, 200)}`;
    });
  });
  appendFileSync(OUT, '\n######## GRID ' + label + '\n' + out.join('\n'));
}
test('steps', async ({ page }) => {
  test.setTimeout(1200000);
  const e1 = new E1(page);
  page.on('dialog', d => { appendFileSync(OUT, '\n######## DIALOG ' + d.type() + ' ' + d.message()); void d.accept(); });
  await e1.login();
  const steps = JSON.parse(readFileSync(process.env.STEPS!, 'utf-8')) as any[];
  for (const s of steps) {
    const f = await frame(page);
    try {
      if (s.viewport) await page.setViewportSize({ width: s.viewport, height: 1080 });
      if (s.app) await e1.openApp(s.app);
      if (s.fast) { const box = page.locator('#TE_FAST_PATH_BOX'); if (!(await box.isVisible())) await page.locator('#drop_mainmenuParent').click(); await box.fill(s.fast); await box.press('Enter'); await page.waitForTimeout(9000); }
      if (s.fill) { await f.locator(s.fill).fill(s.value); }
      if (s.type) { await f.locator(s.type).click(); await page.keyboard.type(s.value); }
      if (s.press) await page.keyboard.press(s.press);
      if (s.click) await f.locator(s.click).first().click();
      if (s.clickText) await f.getByText(s.clickText, { exact: true }).first().click();
      if (s.wait) await page.waitForTimeout(s.wait);
      if (s.dump) await dump(page, s.dump);
      if (s.grid) await grid(page, s.grid);
      if (s.eval) appendFileSync(OUT, '\n######## EVAL\n' + JSON.stringify(await f.evaluate(s.eval)));
    } catch (e) { appendFileSync(OUT, '\n######## STEP ERROR ' + JSON.stringify(s) + ' ' + String(e).slice(0, 300)); if (s.stop) break; }
  }
  for (let i = 0; i < 6; i++) {
    const f = await frame(page);
    const b = (await f.locator('#hc_Cancel').isVisible()) ? '#hc_Cancel' : (await f.locator('#hc_Close').isVisible()) ? '#hc_Close' : null;
    if (!b) break;
    await f.locator(b).click().catch(() => {});
    await page.waitForTimeout(2500);
  }
});
