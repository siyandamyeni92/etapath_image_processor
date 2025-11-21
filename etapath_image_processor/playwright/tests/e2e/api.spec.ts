import { test, expect } from '@playwright/test';

test('images.json has expected shape', async ({ request }) => {
  const res = await request.get('/images.json');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
});
