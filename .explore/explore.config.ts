import { defineConfig } from '@playwright/test';
import { loadEnvFile } from 'node:process';
loadEnvFile('.env');
export default defineConfig({ testDir: '.', testMatch: /(steps|menu|search)\.ts/, workers: 1, timeout: 900000, outputDir: './out',
  reporter: 'list', use: { headless: true, viewport: { width: 1920, height: 1080 }, locale: 'en-US', actionTimeout: 30000 } });
