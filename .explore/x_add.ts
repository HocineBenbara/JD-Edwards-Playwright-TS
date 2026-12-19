import { test } from '@playwright/test';
import { E1 } from '../pages/EnterpriseOne';
import { dump, frame } from './dump';
test('add forms', async ({ page }) => {
  const e1 = new E1(page);
  await e1.login();
  for (const app of (process.env.APPS || 'P01012,P03013,P04012,P4310,P4210,P0411,P03B2002').split(',')) {
    try {
      await e1.openApp(app);
      await page.waitForTimeout(1500);
      await dump(page, app + ' find');
      await e1.app.locator('#hc_Add').click();
      await page.waitForTimeout(4000);
      await dump(page, app + ' add');
    } catch (e) { console.log(app, String(e).slice(0, 300)); }
    for (let i = 0; i < 4; i++) {
      const f = await frame(page);
      const b = (await f.locator('#hc_Cancel').isVisible()) ? '#hc_Cancel' : (await f.locator('#hc_Close').isVisible()) ? '#hc_Close' : null;
      if (!b) break;
      await f.locator(b).click().catch(() => {});
      await page.waitForTimeout(2500);
    }
  }
});
