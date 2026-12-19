import { test as base, expect, type Page, type TestInfo } from '@playwright/test';
import { Authentication } from '../pages/Authentication';
import { E1 } from '../pages/EnterpriseOne';
import { Inquiry } from '../pages/Inquiry';
import { S } from '../pages/selectors';
import { loginVariables, missingEnv, mutationsAllowed } from '../pages/env';
import { artifact, run, evidenceSlug, screen } from '../results';

export { expect };

type Fixtures = {
  /** Sign-in page of a fresh context, recorded from the first frame. */
  auth: Authentication;
  /** EnterpriseOne shell in a fresh context, recorded, signed out on teardown. */
  e1: E1;
  /** Read-only inquiry on the worker's shared live session, recorded. */
  view: Inquiry;
};

/**
 * Records one WebM video and one final PNG per test with the SAP naming:
 * Videos/<ID>_<Title>_<run>.webm and Screenshots/<ID>_<Title>_<run>_<status>.png.
 * The reporter links both files from the individual HTML report.
 */
async function record(page: Page, info: TestInfo, body: () => Promise<void>, before?: () => Promise<void>) {
  const name = evidenceSlug(info.title) + '_' + run;
  await page.screencast.start({ path: artifact('Videos', name + '.webm'), size: screen });
  try {
    await body();
  } finally {
    try {
      if (!page.isClosed()) {
        // The status is final here: the test body has already returned or thrown.
        await page.screenshot({ path: artifact('Screenshots', name + '_' + info.status + '.png'), timeout: 10000 });
      }
    } finally {
      try {
        if (before && !page.isClosed()) await before();
      } finally {
        if (!page.isClosed()) await page.screencast.stop();
        // Controls count this marker to check that each test released its page.
        console.log('[QA] Page de test fermée.');
      }
    }
  }
}

// Read-only business tests share one live session per worker, never a page state on disk.
export const test = base.extend<Fixtures, { workspace: Page }>({
  workspace: [async ({ browser }, use) => {
    const context = await browser.newContext({ viewport: screen, locale: 'en-US' });
    const page = await context.newPage();
    try {
      await use(page);
    } finally {
      try {
        // Best-effort sign-out of the shared session; TC062 tests Sign Out strictly.
        if (!page.isClosed() && await page.locator(S.navigator).isVisible()) {
          // Bounded: the worker fixture must finish well within its own timeout.
          const signOut = new Authentication(page).logout();
          const limit = new Promise((_, fail) => setTimeout(() => fail(Error('60 s')), 60000));
          await Promise.race([signOut, limit]).catch(e => console.warn('Sign Out de fin de worker non confirmé : ' + String(e).split('\n')[0]));
          signOut.catch(() => undefined);
        }
      } finally {
        await context.close().catch(() => undefined);
      }
    }
  }, { scope: 'worker', timeout: 180000 }],

  auth: async ({ page }, use, info) => {
    test.skip(!process.env.JDE_URL?.trim(), 'JDE_URL missing');
    const auth = new Authentication(page);
    await record(page, info, () => use(auth));
  },

  e1: async ({ page }, use, info) => {
    const missing = missingEnv(loginVariables);
    test.skip(!!missing.length, 'Missing environment variables: ' + missing.join(', '));
    const e1 = new E1(page);
    // Sign out while still recording so the video shows the whole session.
    await record(page, info, () => use(e1), async () => {
      if (await page.locator(S.navigator).isVisible()) {
        await test.step('Sign Out', () => new Authentication(page).logout());
      }
    });
  },

  view: async ({ workspace }, use, info) => {
    const missing = missingEnv(loginVariables);
    test.skip(!!missing.length, 'Missing environment variables: ' + missing.join(', '));
    const page = workspace;
    await test.step('Session EnterpriseOne', () => new Authentication(page).ensureSession());
    const inquiry = new Inquiry(new E1(page));
    try {
      await record(page, info, () => use(inquiry));
    } finally {
      // Close the forms this test opened: the next test starts from the bare shell.
      if (!page.isClosed()) {
        await inquiry.closeAll();
        await page.setViewportSize(screen);
      }
      if (process.env.JDE_REUSE_SESSION === 'false' && !page.isClosed() && await page.locator(S.navigator).isVisible()) {
        await new Authentication(page).logout();
      }
    }
  },
});

/**
 * Declares a scenario that cannot run here. It is reported as BLOCKED
 * (skipped with a reason) and never touches the ERP.
 */
export function blocked(title: string, reason: string) {
  test(title, () => {
    test.skip(true, 'BLOCKED • ' + reason);
  });
}

/**
 * Declares a write scenario (records created with the QA_AUTO_ prefix).
 * It runs only when JDE_ALLOW_MUTATIONS=true, i.e. on an environment whose owner
 * authorized record creation; otherwise it is reported as BLOCKED.
 */
export function writes(title: string, body: (fixtures: { view: Inquiry }) => Promise<void>) {
  if (!mutationsAllowed) {
    blocked(title, 'JDE_ALLOW_MUTATIONS is not true: record creation is not authorized on this environment');
    return;
  }
  test(title, async ({ view }) => {
    // A full business flow chains several applications: allow it more time.
    test.setTimeout(600000);
    await body({ view });
  });
}
