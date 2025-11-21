import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright/tests/e2e', // folder where your tests are
  testMatch: ['**/*.spec.ts'],
  timeout: 30 * 1000,
  retries: 1,
  use: {
    baseURL: 'http://localhost:3000',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
