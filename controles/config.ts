import {defineConfig} from '@playwright/test';
import {join} from 'node:path';
import base from '../playwright.config';
import {root,run} from '../results';

export default defineConfig({
  ...base,
  testDir: __dirname,
  testMatch: 'controle.spec.ts',
  outputDir: '../node_modules/.cache/jde-qa/controles',
  // Reporter paths are resolved from this folder.
  reporter: [['list'], ['html', {open: 'never', outputFolder: join(root, 'Playwright', run)}], ['../rapport-jde.ts']],
  timeout: 900000,
  workers: 1,
});
