import { test, expect } from '../fixtures/jde';
import { S } from '../pages/selectors';

/**
 * Sign-in and sign-out (TC061–TC062), as in the SAP project.
 * Each test uses a clean browser context and Steltix Automatic Logon:
 * no user name or password is typed, so none can appear in the video.
 */

test('TC061 – Login', async ({ e1 }) => {
  await test.step('Sign in and check the EnterpriseOne home page', () => e1.login());
  // Navigator is only rendered for an authenticated user; the application frame hosts the forms.
  await expect(e1.page.locator(S.navigator)).toHaveAttribute('title', 'Navigator');
  await expect(e1.page.locator(S.appFrame)).toBeVisible();
});

test('TC062 – Logout', async ({ e1 }) => {
  await test.step('Sign in', () => e1.login());
  await test.step('Sign out from the user menu', () => e1.auth.logout());
  // Sign Out must bring back the sign-in form and remove the shell.
  await expect(e1.auth.password).toBeVisible();
  await expect(e1.page.locator(S.navigator)).toBeHidden();
});
