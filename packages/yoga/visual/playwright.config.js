import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'visual.spec.js',
  outputDir: '.output/results',
  // One folder per component, whatever the machine: run.mjs fixes the browser.
  snapshotPathTemplate: '{testDir}/baseline/{arg}{ext}',
  fullyParallel: true,
  workers: '100%',
  forbidOnly: Boolean(process.env.CI),
  // Without this, a new example would pass in CI with no image to compare.
  updateSnapshots: process.env.CI ? 'none' : 'missing',
  reporter: [
    ['list'],
    ['html', { outputFolder: '.output/report', open: 'never' }],
  ],
  expect: {
    // The default of 0.2 lets a change between two close grays pass.
    toHaveScreenshot: { threshold: 0.05, animations: 'disabled' },
  },
  use: {
    browserName: 'chromium',
    locale: 'en-US',
    timezoneId: 'UTC',
    viewport: { width: 1280, height: 720 },
  },
});
