import { Page, FrameLocator, expect } from '@playwright/test';
import { S } from './selectors';
import { Authentication } from './Authentication';

export class E1 {
  readonly app: FrameLocator;
  constructor(readonly page: Page) {
    this.app = page.frameLocator(S.appFrame);
  }

  /** Sign-in / sign-out helpers bound to the same page. */
  get auth() { return new Authentication(this.page); }

  login() { return this.auth.login(); }

  /**
   * Opens an application with Fast Path. A command may also name a form and a
   * version (e.g. "P4314|W4314A|ZJDE0001"); marker is then the form id to wait for.
   */
  async openApp(code: string, attempts = 3, marker = code + '_W') {
    const box = this.page.locator(S.fastPath);
    // Each interactive form renders its id (e.g. P4310_W4310I) in the app frame.
    const opened = this.app.locator('body').filter({ hasText: marker });
    for (let attempt = 1; ; attempt++) {
      // Fast Path lives in the Navigator drop-down, closed by default. While the
      // home page is still rendering, a click may be ignored or the menu may close again.
      // Navigator is a toggle: after a click, give the menu time to open before
      // clicking again, otherwise the second click closes what the first one opened.
      await expect(async () => {
        if (!(await box.isVisible())) {
          await this.page.locator(S.navigator).click({ timeout: 5000 });
          await expect(box).toBeVisible({ timeout: 8000 });
        }
        await box.fill(code, { timeout: 4000 });
        await expect(box).toHaveValue(code, { timeout: 2000 });
        await expect(box).toBeVisible({ timeout: 2000 });
      }).toPass({ timeout: 60000, intervals: [1000, 2000, 3000] });
      await box.press('Enter', { timeout: 10000 });
      // While the E1 home page is still loading, Fast Path can be swallowed and
      // the frame keeps showing "Loading...". Resubmit only this navigation
      // command (it opens a form, it never writes ERP data).
      try {
        await expect(opened).toHaveCount(1, { timeout: attempt < attempts ? 25000 : 60000 });
        return;
      } catch (error) {
        if (attempt >= attempts) throw error;
        if (await opened.count()) return;
        console.warn(`Fast Path ${code} • form not shown, retry ${attempt + 1}/${attempts}`);
      }
    }
  }

}
