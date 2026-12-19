import { Page } from '@playwright/test';

// Steltix occasionally stalls while loading a static asset. Only
// same-origin GETs for static assets are retried, never a form or ERP action.
export async function loadScripts(page: Page) {
  const origin = new URL(process.env.JDE_ENTRY_URL || process.env.JDE_URL!).origin;
  await page.route(url => url.origin === origin && /\.(js|css|gif|png|jpg)$/i.test(url.pathname), async route => {
    const request = route.request();
    if (request.method() !== 'GET' || !['script','image','stylesheet'].includes(request.resourceType())) return route.fallback();
    try {
      const response = await route.fetch({timeout:12000, maxRedirects:0});
      await route.fulfill({response});
    } catch (error) {
      if (page.isClosed() || (error instanceof Error && /Test ended|Target page, context or browser has been closed/.test(error.message))) {
        console.warn('Session ended while a static asset was loading');
        return;
      }
      if (!(error instanceof Error)) throw error;
      console.warn('Steltix • static asset load interrupted, letting Chromium retry');
      await route.continue();
    }
  });
}
