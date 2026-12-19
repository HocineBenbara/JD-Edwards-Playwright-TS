import { test } from '@playwright/test';
import { appendFileSync } from 'node:fs';
import { E1 } from '../pages/EnterpriseOne';
import { OUT } from './dump';
test('menu', async ({ page }) => {
  test.setTimeout(600000);
  const e1 = new E1(page);
  await e1.login();
  for (const code of (process.env.CODES || 'G43A11').split(',')) {
    const box = page.locator('#TE_FAST_PATH_BOX');
    if (!(await box.isVisible())) await page.locator('#drop_mainmenuParent').click();
    await box.fill(code); await box.press('Enter');
    await page.waitForTimeout(9000);
    const texts = await Promise.all(page.frames().map(async f => f.name() + ' :: ' + (await f.evaluate(() => document.body?.innerText ?? '').catch(() => '')).replace(/\s+/g, ' ').slice(0, 1500)));
    appendFileSync(OUT, '\n######## ' + code + '\n' + texts.filter(t => t.length > 20).join('\n'));
    await page.screenshot({ path: OUT.replace('dump.txt', 'menu_' + code.replace(/\W/g, '_') + '.png') });
  }
});
