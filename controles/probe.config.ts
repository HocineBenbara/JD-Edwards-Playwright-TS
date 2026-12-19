import {defineConfig} from '@playwright/test';
import base from '../playwright.config';

// Keep the deliberately failing probe outside normal discovery.
export default defineConfig({...base, testDir: __dirname, testMatch: 'probe.ts',
  reporter: [['list'], ['../rapport-jde.ts']], workers: 1, retries: 0,
  outputDir: '../node_modules/.cache/jde-qa/probe'});
