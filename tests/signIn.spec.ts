import { test, expect } from '../fixtures/jde';
import { S } from '../pages/selectors';

/**
 * Sign-in form and session security (TC001–TC006).
 * TC001–TC005 only exercise the form: no real credentials are ever submitted.
 * TC006 signs in with Automatic Logon; the e1 fixture signs out afterwards.
 */

// Dummy password typed into the form; it is never sent to the server.
const sample = 'QA_AUTO_' + String(Date.now()).slice(-2);

test.describe('Sign-in form', () => {
  // Every case in this group starts from a freshly loaded sign-in page.
  test.beforeEach(async ({ auth }) => {
    await test.step('Open the sign-in page', () => auth.open());
  });

  test('TC001 – Check the sign-in form', async ({ auth, page }) => {
    // The page is served over HTTPS and identifies itself as JD Edwards.
    await expect(page).toHaveTitle(/JD Edwards/i);
    await expect(page).toHaveURL(/^https:\/\//);
    // Both fields accept input and the submit button is usable and labelled.
    await expect(auth.user).toBeEditable();
    await expect(auth.password).toBeEditable();
    await expect(auth.submit).toBeEnabled();
    await expect(auth.submit).toHaveAccessibleName('Sign In');
    // Credentials must be posted, never put in the URL by a GET.
    expect(await auth.password.evaluate(el => (el as HTMLInputElement).form?.method)).toBe('post');
  });

  test('TC002 – Type credentials with the keyboard and mask the password', async ({ auth }) => {
    await auth.user.fill('QA_AUTO_ID');
    // Tab moves focus from the user field to the password field.
    await auth.user.press('Tab');
    await expect(auth.password).toBeFocused();
    // Type key by key like a user, then check the value is kept but masked.
    await auth.password.pressSequentially(sample);
    await expect(auth.password).toHaveValue(sample);
    await expect(auth.password).toHaveAttribute('type', 'password');
    // Clearing the password must not touch the user name.
    await auth.password.clear();
    await expect(auth.password).toHaveValue('');
    await expect(auth.user).toHaveValue(/qa_auto_id/i);
  });

  test('TC003 – Offer French and English for automatic logon', async ({ auth }) => {
    // The Automatic Logon language list must contain both languages.
    await expect(auth.languages).toBeVisible();
    for (const name of ['French', 'English']) {
      await expect(auth.languages.getByRole('option', { name, exact: true })).toBeEnabled();
    }
  });

  test('TC004 – Check the sign-in destination without sending data', async ({ auth, page }) => {
    // Abort every request so the dummy credentials never leave the browser.
    await page.context().route('**/*', route => route.abort());
    await auth.user.fill('QA_AUTO_ID');
    await auth.password.fill(sample);
    // Capture the POST that Chromium prepares and check it targets HTTPS.
    const destination = page.waitForRequest(request => request.method() === 'POST', { timeout: 10000 });
    await auth.submit.click({ noWaitAfter: true });
    expect(new URL((await destination).url()).protocol).toBe('https:');
  });

  test('TC005 – Limit the password input length', async ({ auth }) => {
    // The password field accepts at most 10 characters.
    await expect(auth.password).toHaveAttribute('maxlength', '10');
    const long = 'QA_AUTO_' + Date.now();
    // Type a longer value: the browser must truncate it to 10 characters and keep it masked.
    await auth.password.pressSequentially(long);
    await expect(auth.password).toHaveValue(long.slice(0, 10));
    await expect(auth.password).toHaveAttribute('type', 'password');
  });
});

test('TC006 – Sign in again after an explicit sign-out', async ({ e1, page }) => {
  const auth = e1.auth;
  await test.step('Open a first session', () => auth.login());
  await test.step('Close the session', () => auth.logout());
  // Reloading the entry page after sign-out must ask for authentication again.
  await auth.open();
  await expect(page.locator(S.navigator)).toBeHidden();
  await test.step('Restore the session', () => auth.ensureSession());
  // Navigator and the application area are available again.
  await expect(page.locator(S.navigator)).toHaveAttribute('title', 'Navigator');
  await expect(page.locator(S.appFrame)).toBeVisible();
});
