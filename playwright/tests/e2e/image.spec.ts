import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute path for fixture file
const fixtureFile = path.resolve(__dirname, '../../fixtures/emtwini_eateries_logo.jpg');

// Increase overall test timeout to 60 seconds
test.setTimeout(60000);

test('upload and process image', async ({ page }) => {
  // Go to upload page
  await page.goto('http://localhost:3000/images/new', { waitUntil: 'domcontentloaded' });

  // Locate the visible file input
  const fileInput = page.locator('input[type="file"]:visible');
  await fileInput.waitFor({ state: 'visible', timeout: 60000 });

  // Upload sample file
  await fileInput.setInputFiles(fixtureFile, { timeout: 60000 });

  // Locate the submit button and click
  const submitButton = page.locator('button:visible, input[type="submit"]:visible');
  await submitButton.waitFor({ state: 'visible', timeout: 60000 });
  await submitButton.click();

  // Expect initial status to show "processing"
  const status = page.locator('#status');
  await expect(status).toHaveText('processing', { timeout: 60000 });

  // Wait for thumbnail to appear
  const thumbnail = page.locator('#thumbnail');
  await thumbnail.waitFor({ state: 'visible', timeout: 60000 });
  await expect(thumbnail).toBeVisible({ timeout: 60000 });
});
