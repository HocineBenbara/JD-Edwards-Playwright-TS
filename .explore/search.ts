import { test } from '@playwright/test';
import { appendFileSync } from 'node:fs';
import { E1 } from '../pages/EnterpriseOne';
import { OUT } from './dump';
test('search', async ({ page }) => {
  test.setTimeout(600000);
  const e1 = new E1(page);
  await e1.login();
  await e1.openApp('P4312');
  for (const q of (process.env.Q || 'Voucher Match').split(',')) {
    const box = page.getByPlaceholder('Search').first();
    await box.fill(q); await box.press('Enter');
    await page.waitForTimeout(8000);
    const texts = await Promise.all(page.frames().map(async f => f.name() + ' :: ' + (await f.evaluate(() => document.body?.innerText ?? '').catch(() => '')).replace(/\s+/g, ' ').slice(0, 2500)));
    appendFileSync(OUT, '\n######## SEARCH ' + q + '\n' + texts.filter(t => /voucher|Voucher/.test(t)).join('\n'));
    await page.screenshot({ path: OUT.replace('dump.txt', 'search.png') });
  }
});
