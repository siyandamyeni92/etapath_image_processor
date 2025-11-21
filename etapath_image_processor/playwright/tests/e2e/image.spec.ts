// Playwright E2E Tests for Image Processing App
// Covers: upload, processing, edit, delete, index,
// and health endpoint checks
// ===============================================

import { test, expect } from '@playwright/test';

// TEST 1: Upload image and verify it processes correctly
// (Happy path end-to-end: upload → processing → completed)

test('upload and process image (happy path)', async ({ page }) => {
  // Go to upload page
  await page.goto('/images/new');

  // Upload sample file (fixture must exist in project)
  await page.setInputFiles('input[type="file"]', 'test/fixtures/files/sample_picture.jpg');

  // Submit form
  await page.click('input[type="submit"]');

  // Expect initial status to show "processing"
  await expect(page.locator('#status')).toHaveText('processing');

  // Wait for Turbo Stream update to replace UI with completed status + thumbnail
  await page.waitForSelector('#thumbnail', { state: 'visible' });

  // Thumbnail should now be visible
  await expect(page.locator('#thumbnail')).toBeVisible();
});


// TEST 2: Verify newest image appears first on index page
// and detail page displays expected values
test('index ordering and detail view', async ({ page }) => {
  // Visit image listing
  await page.goto('/images');

  // Select the first row in the table (latest uploaded image)
  const firstImage = page.locator('table tr:first-child td.name');

  // Assert correct filename appears first
  await expect(firstImage).toHaveText('sample_picture.jpg');

  // Open image details page
  await firstImage.click();

  // Status should reflect final processed state (completed)
  await expect(page.locator('#status')).toHaveText('completed');
});


// TEST 3: Edit an image's name and verify UI updates

test('edit image name', async ({ page }) => {
  // Go to index page
  await page.goto('/images');

  // Open the edit form (assumes text link "Edit" exists)
  await page.click('text=Edit');

  // Update image name
  await page.fill('input[name="image[name]"]', 'Renamed Image');

  // Save
  await page.click('input[type="submit"]');

  // Confirm updated name is displayed on the page
  await expect(page.locator('h1')).toHaveText('Renamed Image');
});


// TEST 4: Delete an image and ensure it is removed from UI

test('destroy image', async ({ page }) => {
  await page.goto('/images');

  // Click delete link for the image (assumes "Delete" text link exists)
  await page.click('text=Delete');

  // Confirm that the deleted image name no longer appears in the table
  await expect(page.locator('table')).not.toContainText('Renamed Image');
});


// TEST 5: Health endpoint check
// Ensures Rails server is alive (/up should return 200)

test('health endpoint', async ({ request }) => {
  const response = await request.get('/up');

  // Server must return HTTP 200 OK
  expect(response.status()).toBe(200);
});
