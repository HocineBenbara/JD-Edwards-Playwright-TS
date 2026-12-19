import { expect, Page } from '@playwright/test';
import { loadScripts } from './assets';
import { env } from './env';
import { S, loginSuccessSelector } from './selectors';

export class Authentication {
  constructor(readonly page: Page) {}
  get user() { return this.page.locator(S.login.user); }
  get password() { return this.page.locator(S.login.password); }
  get submit() { return this.page.locator(S.login.submit); }
  get languages() { return this.page.getByRole('combobox'); }

  async open() {
    const url = process.env.JDE_ENTRY_URL || env('JDE_URL');
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    } catch (error) {
      // Only replay the initial GET. Never resubmit credentials or ERP actions.
      if (!(error instanceof Error && error.name === 'TimeoutError')) throw error;
      console.warn('Steltix • initial page load timed out, navigating again');
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    }
    await expect(this.user).toBeVisible();
    await expect(this.password).toHaveAttribute('type', 'password');
    await expect(this.submit).toBeVisible();
  }

  async logout() {
    const signOut = this.page.locator('#e1LogoutLink');
    // The user menu sometimes takes focus without opening (e.g. while the home page
    // is still rendering): click again until Sign Out shows. The arrow is a toggle,
    // so wait long enough after each click to avoid closing a menu that is opening.
    await expect(async () => {
      if (!(await signOut.isVisible())) {
        await this.page.locator('#userSessionDropdownArrow').click({ timeout: 5000 });
      }
      await expect(signOut).toBeVisible({ timeout: 8000 });
    }).toPass({ timeout: 60000, intervals: [1000, 2000, 3000] });
    this.page.once('dialog', async dialog => {
      if (dialog.type() === 'confirm' && dialog.message().startsWith('There are applications that are currently running')) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
    await signOut.click({ timeout: 12000 });
    await expect(this.user).toBeVisible({ timeout: 45000 });
    await expect(this.page.locator(S.navigator)).toBeHidden();
    await this.page.unrouteAll({behavior:'wait'});
  }

  async ensureSession() {
    if (await this.user.isVisible() || !(await this.page.locator(S.navigator).isVisible())) {
      await this.login();
    }
    await expect(this.page.locator(loginSuccessSelector())).toBeVisible();
  }

  async login() {
    if (process.env.JDE_RETRY_SCRIPTS === 'true') await loadScripts(this.page);
    await this.open();
    const language = process.env.JDE_AUTO_LANGUAGE?.trim();
    if (language) {
      await this.languages.selectOption({ label: language });
    } else {
      await this.user.fill(env('JDE_USER'));
      await this.password.fill(env('JDE_PASSWORD'));
      await this.submit.click();
    }
    await expect(this.password).toBeHidden();
    const navigator = this.page.locator(loginSuccessSelector());
    // Recover a stalled automatic redirect before starting any business action.
    if (language) {
      try {
        await navigator.waitFor({ state: 'visible', timeout: 60000 });
      } catch (error) {
        if (!(error instanceof Error && error.name === 'TimeoutError') || await this.user.isVisible()) throw error;
        await this.page.goto(process.env.JDE_ENTRY_URL || env('JDE_URL'), { waitUntil: 'domcontentloaded' });
      }
    }
    await expect(navigator).toBeVisible({ timeout: language ? 30000 : 60000 });
    // A late redirect can start a navigation that never settles: do not wait forever.
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 }).catch(() => undefined);
    // TC052 counts this marker to prove that one sign-in serves several tests.
    console.log('[QA] Connexion EnterpriseOne.');
  }
}


