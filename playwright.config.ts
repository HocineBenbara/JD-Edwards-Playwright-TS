import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnvFile } from 'node:process';
import { root, run, screen } from './results';

// Shell variables take precedence over the private .env file.
if (existsSync(join(__dirname, '.env'))) loadEnvFile(join(__dirname, '.env'));

export default defineConfig({
  testDir: './tests',
  workers: 1, // The Steltix demo is shared: one browser at a time.
  retries: 0, // A retry would hide intermittent ERP behaviour.
  timeout: 180000,
  outputDir: './node_modules/.cache/jde-qa/execution',
  expect: { timeout: 30000 },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: join(root, 'Playwright', run) }],
    ['./rapport-jde.ts'],
  ],
  use: {
    headless: process.env.JDE_HEADED !== '1', // npm run cas / --headed open a visible browser.
    locale: 'en-US',
    viewport: screen,
    ignoreHTTPSErrors: process.env.JDE_IGNORE_HTTPS_ERRORS === 'true',
    // Videos and screenshots are recorded by the fixtures with SAP naming.
    // Traces are kept for failures only and copied to Test_Results/Traces by the reporter.
    // Trace screenshots are off: they would start a second, 800 px wide screencast
    // that the video recorder reuses, leaving a small picture in a grey frame.
    trace: { mode: 'retain-on-failure', screenshots: false, snapshots: true, sources: true },
    // No single action may hang a test until the global timeout.
    actionTimeout: 30000,
    navigationTimeout: 60000,
  },
});
