/**
 * Playwright Configuration for:
 * - Multi-browser E2E (Chromium + WebKit)
 * - Headless mode in CI, headed locally
 * - Retries in CI
 * - Video + trace on failure
 * - Base URL from environment variable
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright/tests/e2e', // path to your tests
  timeout: 30 * 1000, // 30 seconds per test
  retries: 1, // number of retries for failed tests
  use: {
    baseURL: 'http://localhost:3000', // your Rails server URL
    headless: false, // show the browser while running tests
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure', // record video on test failure
    screenshot: 'only-on-failure', // take screenshot on failure
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Desktop Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
});
