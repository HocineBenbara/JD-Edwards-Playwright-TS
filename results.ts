import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { mkdirSync } from 'node:fs';
const now = new Date();
const stamp = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 23)
  .replace(/[:.]/g, '-')
  .replace('T', '_');
// Share one run ID between the reporter and Playwright workers.
export const run = (process.env.JDE_QA_RUN ??= stamp + '_' + randomUUID());
if (!/^[a-zA-Z0-9_-]+$/.test(run)) throw Error('Identifiant de campagne invalide');
/** Full HD page: videos and screenshots show the whole EnterpriseOne screen, unscaled. */
export const screen = { width: 1920, height: 1080 };
export const root = join(process.cwd(), 'Test_Results');
// Keep the same filename prefix in the reporter, authentication tests and fixtures.
export function evidenceSlug(title: string) {
  return title.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_');
}

export function artifact(folder: string, name: string) {
  mkdirSync(join(root, folder), { recursive: true });
  return join(root, folder, name);
}
